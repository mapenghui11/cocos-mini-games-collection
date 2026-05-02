import { _decorator, Animation, BatchedSkinningModelComponent, BoxCollider2D, Collider2D, Component, Contact2DType, director, IPhysics2DContact, macro, Node, ProgressBar, sys, Tween, UITransform, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('monsterController1')
export class monsterController1 extends Component {
    // 节点的缩放倍数
    monScale: number = 0.4;
    heroScale: number = 0.4;

    // 设置英雄的血量
    heroHP: number = 0;

    // 移动速度
    moveSpeed: number = 80;

    // 每次触发碰撞事件对英雄造成的伤害
    hurtPoint: number = 1;

    // 英雄是否还活着
    isHeroAlive: boolean = true;

    // 英雄血条
    heroHealthBar: Node = null;

    stopMove: boolean = true;

    monAnimation: Animation = null;

    isStartPlay: boolean = true;

    waitMoveEnd: boolean = true;

    curHp: number = 40;

    onLoad() {
        this.curHp = parseInt(sys.localStorage.getItem('mph002-currentHp'))
        if (isNaN(this.curHp)) {
            this.curHp = 40
            sys.localStorage.setItem('mph002-currentHp', 40)
        }
        if (this.curHp=== 40) {
            this.heroHP = 90
        } else if (this.curHp === 60) {
            this.heroHP = 110
        } else if (this.curHp === 80) {
            this.heroHP = 150
        } else if (this.curHp === 100) {
            this.heroHP = 200
        }

        console.log(this.heroHP)

        let heroHealthBar = director.getScene().getChildByPath('Canvas/hero/HpContainer')
        this.heroHealthBar = heroHealthBar;

        this.monAnimation = this.node.getComponent(Animation)
    }

    start() {
        this.followHero()
        this.startPlay()
    }

    startPlay() {
        this.schedule(() => {
            if (this.isStartPlay) {
                let hero = director.getScene().getChildByPath('Canvas/hero');
                let heroPos = hero.position.x
                let bossPos = this.node.position.x

                if (Math.abs(heroPos - bossPos) > 145) {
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
        director.on('stopMove1', () => { this.stopMove = false; }, this)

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
                    // 计算怪物和英雄的最小间距
                    let minSpacing = (heroWidth * 0.4 / 2 + monWidth * 0.4 / 2)

                    // 如果怪物和英雄的间距小于最小间距
                    if (Math.abs(heroPosX - nodePos.x) < minSpacing) {
                        let heroScale = hero.scale.x
                        let monScale = this.node.scale.x

                        if (this.stopMove) {
                            if (heroScale > 0 && monScale < 0) {
                                heroPosX = heroPosX - (heroWidth / 2 + monWidth * this.monScale) - 100
                                console.log(heroPosX)
                                let tween = new Tween(this.node);
                                tween.to(0.8, { position: new Vec3(heroPosX, nodePos.y, 0) }, {
                                    onComplete: () => {
                                        this.node.setScale(-monScale, 0.4)
                                    },
                                });
                                tween.start();
    
                            } else if (heroScale < 0 && monScale > 0) {
                                heroPosX = heroPosX + (heroWidth / 2 + monWidth * this.monScale) + 100
                                let tween = new Tween(this.node);
                                tween.to(0.8, { position: new Vec3(heroPosX, nodePos.y, 0) }, {
                                    onComplete: () => {
                                        this.node.setScale(-monScale, 0.4)
                                    }
                                });
                                tween.start();
                            }
                        }
                         // 如果英雄在怪物的右边
                    }
                    if (heroPosX >= nodePos.x) {
                        this.node.setScale(this.monScale, this.monScale)
                        heroPosX = heroPosX - (heroWidth * this.heroScale / 2 + monWidth * this.monScale / 2)

                        let tween = new Tween(this.node);
                        tween.to(1, { position: new Vec3(heroPosX, nodePos.y, 0) });
                        tween.start();
                        // 如果英雄在怪物的左边
                    } else if (heroPosX < nodePos.x) {
                        this.node.setScale(-this.monScale, this.monScale)
                        heroPosX = heroPosX + (heroWidth * this.heroScale / 2 + monWidth * this.monScale / 2)
                        let tween = new Tween(this.node);
                        tween.to(1, { position: new Vec3(heroPosX, nodePos.y, 0) });
                        tween.start();
                    }
                    // 如果英雄和怪物的间距0，则英雄会受到怪物的攻击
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
                                    hero.active = false;
                                    this.monAnimation.play('boss1_stand')
                                    // 发送显示游戏失败弹窗的回调
                                    director.emit('game_result_fail')
                                }
                            }
                        }
                    }
                }
            }, 0.5, macro.REPEAT_FOREVER, 0)
        }
    }
}


