import { _decorator, Animation, Component, director, find, instantiate, Node, Prefab, RigidBody2D, tween, Tween, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemy1Controller')
export class enemy1Controller extends Component {

    role: Node = null
    animation: Animation = null

    hp: number = 200

    scale: number = 0.7

    moveDistance: number = 400;

    isNowPlayingAni: boolean = false

    patrolDirection: number = -1

    posX: number = 0;

    gameOver: boolean = false

    @property(Prefab)
    goldCoinPrefab: Prefab = null;

    start() {
        this.role = director.getScene().getChildByPath('Canvas/role')
        this.animation = this.node.getComponent(Animation)

        this.posX = this.node.position.x

        this.patrol();

        director.on('useSkill', (skillAp, skillScope, direction) => {
            if (skillAp !== 100) { return }
            let distance = this.node.position.x - this.role.position.x + 850;

            if (direction * distance > 0 && Math.abs(distance) < skillScope) {
                this.hp -= skillAp;
                if (this.hp <= 0) {
                    this.node.destroy();

                    if (this.getRandom(1, 3) !== 1) {
                        this.createGoldCoinPrefab(-2)
                        this.createGoldCoinPrefab(2)
                    }

                    director.emit('destroyEnemy')
                }
            }
        }, this);

        director.on('gameOver', () => {
            this.gameOver = true
        }, this)
    }

    patrol() {
        if (this.isNowPlayingAni || this.gameOver) return;

        let patrolDistance = this.patrolDirection * 200;

        tween(this.node)
            .to(1, { position: new Vec3(this.posX + patrolDistance, this.node.position.y) }, {
                onStart: () => {
                    this.animation.play('enemy1Move')
                },
                onComplete: () => {
                    this.checkAndAttack();
                    this.patrolDirection *= -1;
                }
            }).start();
    }

    checkAndAttack() {
        let distance = this.node.position.x + 850 - this.role.position.x;

        if (Math.abs(distance) < 300) {
            this.isNowPlayingAni = true;

            if (distance < 0) {
                this.node.setScale(this.scale, this.scale);
            }

            this.animation.play('enemy1Attack');

            this.animation.once(Animation.EventType.PLAY, () => {
                this.node.setScale(this.scale * this.patrolDirection, this.scale)
            }, this);

            this.animation.once(Animation.EventType.FINISHED, () => {
                this.animation.play('enemy1Stand');
                this.isNowPlayingAni = false;
                director.emit('roleHurt')
                this.patrol();
            }, this);
        } else {
            this.patrol();
        }
    }

    createGoldCoinPrefab(direction: number) {
        let goldCoin = instantiate(this.goldCoinPrefab);
        goldCoin.setParent(find('Canvas'));
        goldCoin.setPosition(this.node.position.x, this.node.position.y)
        goldCoin.getComponent(RigidBody2D).linearVelocity = new Vec2(direction, 6);
    }

    onDestroy() {
        this.unschedule(this.checkAndAttack)
    }


    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

