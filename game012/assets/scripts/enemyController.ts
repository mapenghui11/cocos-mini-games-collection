import { _decorator, Animation, Collider2D, Component, Contact2DType, director, find, instantiate, IPhysics2DContact, macro, Node, Prefab, ProgressBar, RigidBody2D, Sprite, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemyController')
export class enemyController extends Component {

    @property(Prefab)
    gun: Prefab = null;

    @property(ProgressBar)
    enemyHpContainer: ProgressBar = null;

    @property(Sprite)
    enemyStand: Sprite = null;

    enemyHp: number = 100;

    enemyAttack: boolean = true

    start() {

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        this.schedule(() => {
            if (this.enemyAttack) {
                
                this.node.getComponent(Animation).play('enemyAttack')

                this.scheduleOnce(() => {

                    // 生成预制体
                    let gun = instantiate(this.gun);

                    gun.setParent(find('Canvas'));

                    gun.setSiblingIndex(3);

                    gun.setPosition(250, this.node.position.y + 30)

                    // 计算敌人和玩家的角度
                    let angleDeg = this.calcRotation()

                    let randomAngleDeg = this.getRandom(angleDeg - 10, angleDeg + 10)

                    // 改变敌人箭的角度
                    gun.setRotationFromEuler(0, 0, randomAngleDeg)

                    // 往玩家的方向发射箭
                    let angleInDegrees: number = gun.eulerAngles.z;

                    let angleInRadians: number = angleInDegrees * Math.PI / 180;

                    let velocityX: number = Math.cos(angleInRadians);
                    let velocityY: number = Math.sin(angleInRadians);

                    let velocity: Vec2 = new Vec2(velocityX, velocityY).multiplyScalar(-200);

                    gun.getComponent(RigidBody2D).linearVelocity = velocity;

                }, 1.2)
            }

        }, 2, macro.REPEAT_FOREVER, 0)

        director.on('playEnemyHurtAni', () => {
            this.node.getComponent(Animation).play('enemyHurt')
        }, this)

        director.on('enemyStopAttack', ()=>{
            console.log('监听到敌人停止攻击')
            this.enemyAttack = false;
        }, this)

        director.on('heroRevive', () => {
            console.log('监听到敌人开始攻击')
            this.enemyAttack = true;
        }, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 555) {
            this.enemyHp -= 50
            this.enemyHpContainer.progress = this.enemyHp / 100
        }
        if (this.enemyHp <= 0) {
            director.emit('enemyDie')
            this.scheduleOnce(() => {
                this.enemyStand.destroy()
            }, 0)
            director.emit('createNewEnemy')
        }
    }

    calcRotation() {
        let rolePos = new Vec2(-274, -28)
        let enemyPos = this.node.getPosition();

        let deltaX: number = enemyPos.x - rolePos.x;
        let deltaY: number = enemyPos.y - rolePos.y;

        let angleRad: number = Math.atan2(deltaY, deltaX);

        let angleDeg: number = angleRad * 180 / Math.PI;

        if (angleDeg < 0) {
            angleDeg += 360;
        }

        return angleDeg
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}


