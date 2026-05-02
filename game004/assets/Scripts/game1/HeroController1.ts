import { _decorator, Animation, AnimationClip, BoxCollider2D, Button, Component, Director, director, find, instantiate, IPhysics2DContact, Label, macro, Node, PolygonCollider2D, Prefab, ProgressBar, sys, Tween, UITransform, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('HeroController1')
export class HeroController1 extends Component {

    // 当前关卡通关后解锁的下一关卡
    nextLevel: string = '2';

    // 怪物血量
    monHP: number = 100;

    // 怪物数量
    monCount: number = 1;

    monWidth: number = 0;
    heroWidth: number = 0;

    isAttack: boolean = false;

    // 一次碰撞事件减少多少血量
    hurtPoint: number = 0;

    // 攻击动画播放时间
    attackAnimPlayTime: number = 4

    monPrefab1: Node = null;

    // 怪物血槽
    monHealthBar1: Node = null;

    @property({ type: Prefab })
    public monPrefab: Prefab | null = null;

    goldNumber: number = 0;

    @property(Label)
    goldNumLabel: Label = null;

    // 玩家解锁的关卡列表, 默认只解锁了第一个关卡
    unlockedLevelList = ['1'];

    hero_animation: Animation = null;

    curAp: number = 40;

    onLoad() {
        this.curAp = parseInt(sys.localStorage.getItem('mph002-currentAp'))
        console.log('this.curAp', this.curAp)
        if (isNaN(this.curAp)) {
            console.log('this.curAp')
            this.curAp = 40
            sys.localStorage.setItem('mph002-currentAp', 40)
        }
        if (this.curAp === 40) {
            this.hurtPoint = 5
        } else if (this.curAp === 60) {
            this.hurtPoint = 10
        } else if (this.curAp === 80) {
            this.hurtPoint = 15
        } else if (this.curAp === 100) {
            this.hurtPoint = 20
        }
    }

    start() {
        // 生成预制体
        let monster = instantiate(this.monPrefab);
        monster.setParent(find('Canvas'));
        monster.setPosition(360, -140);

        monster.setSiblingIndex(3);

        // 获取怪物血条
        this.monHealthBar1 = monster.getChildByName('healthBar');
        this.monPrefab1 = monster

        this.hero_animation = this.node.getComponent(Animation)
        
        let monWidth = this.monPrefab1.getComponent(UITransform).contentSize.width
        let heroWidth = this.node.getComponent(UITransform).contentSize.width

        this.monWidth = monWidth
        this.heroWidth = heroWidth

        // 获取金币数量
        let goldNumber = sys.localStorage.getItem('mph002_goldNumber')
        let unlockedLevels = sys.localStorage.getItem('mph002_unlockedLevels')
        if (goldNumber === null) {
            sys.localStorage.setItem('mph002_goldNumber', 0)
        }
        if (unlockedLevels === null) {
            sys.localStorage.setItem('mph002_unlockedLevels', JSON.stringify(this.unlockedLevelList))
        }

        let moveRightButton = director.getScene().getChildByPath('Canvas/ControlButton/moveRightButton');
        let moveLeftButton = director.getScene().getChildByPath('Canvas/ControlButton/moveLeftButton');

        this.schedule(() => {
            if (this.node.position.x > 400) {
                moveRightButton.getComponent(Button).interactable = false;
            } else {
                moveRightButton.getComponent(Button).interactable = true;
            }

            if (this.node.position.x < -450) {
                moveLeftButton.getComponent(Button).interactable = false;
            } else {
                moveLeftButton.getComponent(Button).interactable = true;
            }
        }, 0.1, macro.REPEAT_FOREVER, 0)
    }

    hurtMonster() {
        let mon1Pos = this.monPrefab1.position.x
        let heroPos = this.node.position.x

        let spacing = (this.monWidth * 0.4 / 2 + this.heroWidth * 0.4 / 2)
        let absMon1Spacing = Math.abs(mon1Pos - heroPos)

        if (this.monHealthBar1) {
            if (mon1Pos < heroPos) {
                if (this.node.scale.x < 0) {
                    if (absMon1Spacing < spacing + 50) {
                        this.reduceMon1Hp()
                    }
                }
            } else if (mon1Pos > heroPos) {
                if (this.node.scale.x > 0) {
                    if (absMon1Spacing < spacing + 50) {
                        this.reduceMon1Hp()
                    }
                }
            }
        }
    }

    reduceMon1Hp() {
        this.monHP -= this.hurtPoint;
        this.monHealthBar1.getComponent(ProgressBar).progress = this.monHP / 100

        if (this.monHP <= 0) {
            director.emit('stopMove1')
            let attackButton = director.getScene().getChildByPath('Canvas/ControlButton/attackButton');

            attackButton.getComponent(Button).interactable = false

            if (this.goldNumber > 0) {
                this.goldNumber += 100;
            } else {
                this.goldNumber = 100;
            }
            this.goldNumLabel.string = this.goldNumber.toString()

            this.monPrefab1.active = false;

            let curPos = sys.localStorage.getItem('mph002_goldNumber')

            sys.localStorage.setItem('mph002_goldNumber', parseInt(curPos) + this.goldNumber)
            console.log(sys.localStorage.getItem('mph002_goldNumber'))
            // 发送游戏结束回调
            director.emit('game_result_win')
            // 获取玩家当前解锁的关卡
            let curUnlocked = sys.localStorage.getItem('mph002_unlockedLevels')
            // 如果当前已解锁关卡不包括下一关卡
            if (!curUnlocked.includes(this.nextLevel)) {
                let curUnlockedArr = JSON.parse(curUnlocked)
                // 添加下一关卡到已解锁关卡
                curUnlockedArr.push(this.nextLevel)
                sys.localStorage.setItem('mph002_unlockedLevels', JSON.stringify(curUnlockedArr))
            }
        }
    }

    startFollow() {
        director.emit('startMove')
    }

    moveRight() {
        let curPos = this.node.position
        let curScale = this.node.scale
        let animation = this.node.getComponent(Animation)
        let moveRightButton = director.getScene().getChildByPath('Canvas/ControlButton/moveRightButton');

        if (curScale.x === -0.6) {
            this.node.setScale(-curScale.x, curScale.y);
        }
        if (this.hero_animation) {
            let animAttackState = this.hero_animation.getState('hero_attack')
            if (animAttackState && animAttackState.isPlaying) {
                console.log('當前有動畫正在播放')
            } else {
                let tween = new Tween(this.node);

                tween.to(0.3, { position: new Vec3(curPos.x + 150, curPos.y, 0) }, {
                    onStart() {
                        moveRightButton.active = false
                        animation.play('hero_walk')
                    }, onComplete() {
                        moveRightButton.active = true
                        animation.play('hero_stand')
                    }
                });
                tween.start();
            }
        }
    }

    moveLeft() {
        let curPos = this.node.position
        let curScale = this.node.scale
        let animation = this.node.getComponent(Animation)
        let moveLeftButton = director.getScene().getChildByPath('Canvas/ControlButton/moveLeftButton');
        if (curScale.x === 0.6) {
            this.node.setScale(-curScale.x, curScale.y);
        }
        if (this.hero_animation) {
            let animAttackState = this.hero_animation.getState('hero_attack')
            if (animAttackState && animAttackState.isPlaying) {
                console.log('當前有動畫正在播放')
            } else {
                let tween = new Tween(this.node);
                tween.to(0.3, { position: new Vec3(curPos.x - 150, curPos.y, 0) }, {
                    onStart() {
                        moveLeftButton.active = false
                        animation.play('hero_walk')
                    }, onComplete() {
                        moveLeftButton.active = true
                        animation.play('hero_stand')
                    }
                });
                tween.start();
            }
        }
    }

    normalAttack() {
        console.log('normal Attack')
        if (this.hero_animation) {
            let animWalkState = this.hero_animation.getState('hero_walk')
            // let animAttackState = this.hero_animation.getState('hero_attack')
            if (animWalkState && animWalkState.isPlaying) {
                console.log('當前有動畫正在播放')
            } else {
                this.hero_animation.play('hero_attack')

                let attackButton = director.getScene().getChildByPath('Canvas/ControlButton/attackButton');
                attackButton.getComponent(Button).interactable = false;

                this.hero_animation.on(Animation.EventType.FINISHED, () => {
                    this.hero_animation.play('hero_stand')
                    this.isAttack = false;
                    attackButton.getComponent(Button).interactable = true;
                    // console.log('動畫播放完成的回調', attackButton.getComponent(Button).interactable)
                }, this);


                // 获取指定动画的动画状态
                let animState = this.hero_animation.getState('hero_attack');

                // 检查动画状态是否存在且是否在播放
                if (animState && animState.isPlaying) {
                    this.isAttack = true;
                    this.scheduleOnce(() => {
                        if (this.isAttack) {
                            this.hurtMonster()
                        }
                    }, 0.1)
                }
            }
        }
    }
}


