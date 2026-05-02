import { _decorator, Animation, Component, director, find, instantiate, Node, Prefab, RigidBody2D, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemy3Controller')
export class enemy3Controller extends Component {

    hp: number = 100;
    
    role: Node = null

    scale: number = 0.8

    direction: number = -1

    gameOver: boolean = false

    animation: Animation = null

    isNowPlayingAni: boolean = false

    @property(Prefab)
    goldCoinPrefab: Prefab = null;

    start() {
        this.role = director.getScene().getChildByPath('Canvas/role')
        this.animation = this.node.getComponent(Animation)
        
        this.schedule(() => {
            if (!this.isNowPlayingAni && !this.gameOver) {
                this.checkAndAttack() 
            }
        }, 0.5)

        director.on('useSkill', (skillAp, skillScope, direction) => {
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

    checkAndAttack() {
        let distance = this.node.position.x + 850 - this.role.position.x;

        if (Math.abs(distance) < 200) {
            this.isNowPlayingAni = true;

            this.direction = distance < 0 ? 1 : -1

            this.animation.play('enemy3Attack');

            this.animation.once(Animation.EventType.PLAY, () => {
                this.node.setScale(this.scale * this.direction, this.scale)
            }, this);

            this.animation.once(Animation.EventType.FINISHED, () => {
                this.animation.play('enemy3Stand');
                this.isNowPlayingAni = false;
                director.emit('roleHurt')
            }, this);
        }
    }

    createGoldCoinPrefab(direction: number) {
        let goldCoin = instantiate(this.goldCoinPrefab);
        goldCoin.setParent(find('Canvas/bg'));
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

