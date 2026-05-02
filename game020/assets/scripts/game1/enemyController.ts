import { _decorator, Collider2D, Component, Contact2DType, director, find, instantiate, IPhysics2DContact, macro, Node, Prefab, RigidBody2D, sys, Tween, tween, v3, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemyController')
export class enemyController extends Component {

    // 是否开始巡逻
    isStarPatrol: boolean = false;

    // 巡逻的速度
    patrolSpeed: number = 200;

    // 巡逻的折返点
    patrolDistance: number = 1000;

    @property(Prefab)
    bomb: Prefab = null;

    onLoad() {
        let curLevel = sys.localStorage.getItem('game020-curLevel')
        if (curLevel === '2') {
            this.patrolSpeed = 300;
        } else if (curLevel === '3') {
            this.patrolSpeed = 400;
            this.patrolDistance = 900;
        } else if (curLevel === '4') {
            this.patrolSpeed = 500;
            this.patrolDistance = 800;
        } else if (curLevel === '5') {
            this.patrolSpeed = 500;
            this.patrolDistance = 600;
        }
    }

    start() {
        // 当前是否存在缓动进程
        let isTweenFinish = true;

        // 设置怪物随机左右巡逻
        let dirdection = this.getRandomDirection()

        let tween = new Tween(this.node);
        tween.to(1, { position: v3(dirdection * this.patrolDistance / 2, this.node.position.y, 0) }, {
            onComplete: () => {
                this.isStarPatrol = true;
            }
        }).start();

        director.on("gameOver", () => {this.scheduleOnce(() => {
            if (this.node) {
                this.node.destroy();
            }
        }, 0)})

        director.on("userDestoryEnemy", () => {
            console.log("监听到使用击杀", this.node)
            let hero = director.getScene().getChildByPath('Canvas/hero')
            let distance = Vec3.distance(this.node.position, hero.position)
            if (distance < 1000) {
                this.scheduleOnce(() => {
                    this.node.destroy();
                }, 0)
            }})

        this.schedule(() => {

            // 获取当前enemy和hero位置
            let enemyPos = this.node.position
            let hero = director.getScene().getChildByPath('Canvas/hero')

            if (hero && enemyPos.y - hero.position.y < 800 && enemyPos.y - hero.position.y > 0) {
                // 生成炸弹预制体
                let bomb = instantiate(this.bomb);
                bomb.setParent(find('Canvas'));
                bomb.setPosition(enemyPos.x, enemyPos.y)

                // 定时丢出炸弹
                let direction = this.calcBombDirection(bomb.position, hero.position);
                bomb.getComponent(RigidBody2D).linearVelocity = direction
            }

            if (this.isStarPatrol && isTweenFinish) {

                if (enemyPos.x > 0) {
                    // 设置翻转
                    this.node.setScale(-1, 1)
                    let tween = new Tween(this.node);
                    tween.to(this.patrolDistance / this.patrolSpeed, { position: v3(-this.patrolDistance, enemyPos.y, 0) }, {
                        onStart: () => {
                            isTweenFinish = false
                        },
                        onComplete: () => {
                            isTweenFinish = true
                        }
                    })
                    tween.start()

                } else {
                    this.node.setScale(1, 1)
                    let tween = new Tween(this.node);
                    tween.to(this.patrolDistance / this.patrolSpeed, { position: v3(this.patrolDistance, enemyPos.y, 0) }, {
                        onStart: () => {
                            isTweenFinish = false
                        },
                        onComplete: () => {
                            isTweenFinish = true
                        }
                    })
                    tween.start()

                }
            }
        }, 0.5, macro.REPEAT_FOREVER, 0)
    }

    update(deltaTime: number) {

    }

    getRandomDirection() {
        return Math.random() > 0.5 ? 1 : -1;
    }

    // 计算炸弹的方向
    calcBombDirection(start: Vec3, target: Vec3): Vec2 {
        const direction = new Vec2(target.x - start.x, target.y - start.y);
        direction.y += 30;
        return direction.normalize().multiplyScalar(10);
    }
}

