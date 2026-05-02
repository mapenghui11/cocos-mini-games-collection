import { _decorator, Animation, BatchedSkinningModelComponent, BoxCollider2D, Collider2D, Component, Contact2DType, director, IPhysics2DContact, macro, Node, ProgressBar, sys, Tween, UITransform, Vec3 } from 'cc';
import { MINIGAME } from 'cc/env';
const { ccclass, property } = _decorator;

@ccclass('monsterController5')
export class monsterController5 extends Component {
    // 设置英雄的血量
    heroHP: number = 100;

    // 每次触发碰撞事件对英雄造成的伤害
    hurtPoint: number = 10;

    // 英雄是否还活着
    isHeroAlive: boolean = true;

    // 英雄血条
    heroHealthBar: Node = null;

    stopMove: boolean = true;

    count: number = 0;

    isStartPlay: boolean = true;

    monAnimation: Animation = null;

    curHp: number = 40;

    onLoad() {
        this.curHp = parseInt(sys.localStorage.getItem('mph002-currentHp'))

        if (isNaN(this.curHp)) {
            this.curHp = 40
            sys.localStorage.setItem('mph002-currentHp', 40)
        }
        if (this.curHp === 40) {
            this.heroHP = 90
        } else if (this.curHp === 60) {
            this.heroHP = 110
        } else if (this.curHp === 80) {
            this.heroHP = 150
        } else if (this.curHp === 100) {
            this.heroHP = 200
        }

        let heroHealthBar = director.getScene().getChildByPath('Canvas/hero/HpContainer')
        this.heroHealthBar = heroHealthBar;

        this.monAnimation = this.node.getComponent(Animation)
    }

    start() {
        this.followHero()
        this.startPlay()
    }

    setHeroAlive() {
        this.isHeroAlive = false;
    }

    setStopMove() {
        this.stopMove = false;
    }
    setStartMove() {
        this.stopMove = true;
    }

    startPlay() {
        this.schedule(() => {
            if (this.isStartPlay) {
                let hero = director.getScene().getChildByPath('Canvas/hero');
                let heroPos = hero.position.x
                let bossPos = this.node.position.x

                console.log('startPlay', Math.abs(heroPos - bossPos))

                if (Math.abs(heroPos - bossPos) > 180) {
                    this.isStartPlay = false
                    this.monAnimation.play('boss1_run')
                    this.monAnimation.on(Animation.EventType.FINISHED, () => {
                        this.isStartPlay = true;
                    }, this)
                } else {
                    this.isStartPlay = false
                    this.monAnimation.play('boss1_attack')
                    this.monAnimation.on(Animation.EventType.FINISHED, () => {
                        this.isStartPlay = true;
                    }, this)
                }
            }
        }, 0.1, macro.REPEAT_FOREVER, 0)
    }

    followHero() {
        // 监听怪物ai是否停止追击英雄
        director.on('stopMove', this.setStopMove, this)
        director.on('startMove', this.setStartMove, this)
        // 监听英雄是否死亡，如果死亡则改变英雄状态
        director.on('HeroDie', this.setHeroAlive, this)
        // 获取英雄节点
        let hero = director.getScene().getChildByPath('Canvas/hero');
        if (hero) {
            this.schedule(() => {
                if (this.isHeroAlive && this.stopMove) {
                    // 获取英雄节点的x坐标
                    let heroPosX = hero.position.x
                    // 获取英雄节点和怪物节点的宽度
                    let heroWidth = hero.getComponent(UITransform).contentSize.width
                    let monWidth = this.node.getComponent(UITransform).contentSize.width

                    // 获取怪物节点的位置
                    let nodePos = this.node.position

                    // 如果怪物和英雄的间距小于最小间距
                    if (Math.abs(heroPosX - nodePos.x) < 100) {
                        let heroScale = hero.scale.x
                        let monScale = this.node.scale.x
                        if (heroScale > 0 && monScale < 0) {

                            heroPosX = heroPosX - (heroWidth * 0.6 / 2 + monWidth * 0.7) - 150

                            let tween = new Tween(this.node);
                            tween.to(0.5, { position: new Vec3(heroPosX, nodePos.y, 0) }, {
                                onComplete: () => {
                                    this.node.setScale(0.7, 0.7)
                                },
                            });
                            tween.start();

                        } else if (heroScale < 0 && monScale > 0) {

                            heroPosX = heroPosX + (heroWidth * 0.6 / 2 + monWidth * 0.7) + 150

                            let tween = new Tween(this.node);
                            tween.to(0.5, { position: new Vec3(heroPosX, nodePos.y, 0) }, {
                                onComplete: () => {
                                    this.node.setScale(-0.7, 0.7)
                                }
                            });
                            tween.start();
                        }
                        // 如果英雄在怪物的右边
                    }
                    if (heroPosX >= nodePos.x) {

                        this.node.setScale(0.7, 0.7)
                        heroPosX = heroPosX - (heroWidth / 2 + monWidth * 0.7 / 2) + 100

                        let tween = new Tween(this.node);
                        tween.to(1, { position: new Vec3(heroPosX, nodePos.y, 0) }, {
                        });
                        tween.start();
                        // 如果英雄在怪物的左边
                    } else if (heroPosX < nodePos.x) {

                        this.node.setScale(-0.7, 0.7)
                        heroPosX = heroPosX + (heroWidth / 2 + monWidth * 0.7 / 2) - 100

                        let tween = new Tween(this.node);
                        tween.to(1, { position: new Vec3(heroPosX, nodePos.y, 0) }, {
                        });
                        tween.start();
                    }
                    // 如果英雄和怪物的间距小于最小间距的正负10的范围，则英雄会受到怪物的攻击
                    if (Math.abs(heroPosX - nodePos.x) < 10) {
                        if (this.heroHealthBar) {
                            // 获取英雄血条组件的进度属性
                            let heroHp = this.heroHealthBar.getComponent(ProgressBar).progress
                            // 设置属性为当前血量减去伤害点
                            let heroHP = heroHp * this.heroHP - this.hurtPoint;
                            // 设置英雄血条组件的进度属性
                            this.heroHealthBar.getComponent(ProgressBar).progress = heroHP / this.heroHP;
                            if (heroHP <= 0) {
                                if (hero) {
                                    // 设置英雄死亡
                                    this.isHeroAlive = false;
                                    // 发送英雄死亡的回调
                                    director.emit('HeroDie')
                                    hero.active = false;
                                    this.monAnimation.play('boss1_stand')
                                    // 发送显示游戏失败弹窗的回调
                                    director.emit('game_result_fail')
                                }
                            }
                        }
                    }
                }

            }, 0.2, macro.REPEAT_FOREVER, 0)
        }
    }
}


