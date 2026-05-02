import { _decorator, Button, Collider, Collider2D, Component, Contact2DType, director, ERigidBody2DType, Input, input, IPhysics2DContact, Label, macro, Node, PhysicsSystem2D, RigidBody2D, sys, Tween, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('role1Controller')
export class role1Controller extends Component {

    curLevel: number = 1
    nextLevel: number = 2;

    speed: number = 1200;

    curPosY: number = 0;

    curBallNum: number = 0;

    isSendMove: boolean = false;

    role1RigidBody: RigidBody2D = null;

    // 碰到龙珠时获得的奖励数量
    getBallNum: number = 1;

    // 是否使用技能3
    isUseSkill3: boolean = false
    reviveNum: number = 0

    isAllowDie: boolean = true

    @property(Node)
    role2: Node = null;

    @property(Node)
    revievBg: Node = null;

    @property(Node)
    revievFail: Node = null;

    @property(Node)
    revievSuccess: Node = null;

    @property(Node)
    gameOverPopup: Node = null;

    @property(Label)
    bestScore: Label = null;
    @property(Label)
    finalBallNum: Label = null;

    @property(Label)
    ballNum: Label = null

    @property(Button)
    skill2Button: Button = null;
    @property(Button)
    skill3Button: Button = null;
    @property(Button)
    skill4Button: Button = null;

    @property(Label)
    curScore: Label = null;

    onLoad() {
        let curLevel = sys.localStorage.getItem('game036-curLevel')
        this.curLevel = parseInt(curLevel)
        this.nextLevel = this.curLevel + 1
        for (let n = 2; n < 5; n++) {
            let skillNum = sys.localStorage.getItem(`game036-skill${n}Num`)
            if (parseInt(skillNum) === 1) {
                let skillButton = director.getScene().getChildByPath(`Canvas/allSkill/skill${n}`)
                skillButton.getComponent(Button).interactable = true
            }
        }
    }

    start() {
        this.role1RigidBody = this.node.getComponent(RigidBody2D)

        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        let collider2 = this.role2.getComponent(Collider2D);
        collider2.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact2, this);

        let bestScore = sys.localStorage.getItem('game036-bestScore')
        if (bestScore === null) {
            sys.localStorage.setItem('game036-bestScore', 0)
            bestScore = sys.localStorage.getItem('game036-bestScore')
        }

        this.schedule(() => {
            if (this.node.position.y <= 95 && this.isSendMove) {
                director.emit('role2Move', this.curPosY)
                this.isSendMove = false
            }
        }, 0.05, macro.REPEAT_FOREVER, 0)

        director.on('gameSuccess', () => {
            input.off(Input.EventType.TOUCH_START, this.onTouchStart, this)
            input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this)
            director.emit("isGameOver", true)

            let curScoreLabel = director.getScene().getChildByPath('Canvas/curScoreLabel')
            let curScore = curScoreLabel.getComponent(Label).string

            if (parseInt(curScore) > parseInt(bestScore)) {
                sys.localStorage.setItem('game036-bestScore', curScore)
                bestScore = sys.localStorage.getItem('game036-bestScore')
            }

            let bestScoreLabel = director.getScene().getChildByPath('Canvas/gameOverPopup/gameOver/bestScore')
            bestScoreLabel.getComponent(Label).string = `${bestScore}`

            let finalBallNumLabel = director.getScene().getChildByPath('Canvas/gameOverPopup/gameOver/ballNum')
            finalBallNumLabel.getComponent(Label).string = `${this.curBallNum}`

            if (this.gameOverPopup) {
                console.log('aaaaaa')
                this.gameOverPopup.active = true
            } else {
                let gameOverPopup = director.getScene().getChildByPath('Canvas/gameOverPopup')
                gameOverPopup.active = true
            }
            
            // 获得的龙珠存入缓存
            let ballNum = sys.localStorage.getItem('game036-ballNum')
            sys.localStorage.setItem('game036-ballNum', parseInt(ballNum) + this.curBallNum)

            // 解锁下一关卡
            let unlockLevel = sys.localStorage.getItem("game036-unlockLevel")
            if (!unlockLevel.includes(this.nextLevel)) {
                let unlockLevelsArr = JSON.parse(unlockLevel)
                unlockLevelsArr.push(this.nextLevel)
                sys.localStorage.setItem('game036-unlockLevel', JSON.stringify(unlockLevelsArr))
            }
        })
    }

    onTouchStart() {
        let tween = new Tween(this.node);
        tween.to(400 / this.speed, { position: new Vec3(-220, 490, 0) })
        tween.start();
    }

    onTouchEnd() {
        this.curPosY = this.node.position.y
        let tween = new Tween(this.node);
        tween.to(400 / this.speed, { position: new Vec3(-220, 90, 0) }, {
            onComplete: () => {
                this.isSendMove = true
            }
        })
        tween.start();
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {
            this.gameFail()
            this.scheduleOnce(() => {
                if (box_collier.node) {
                    box_collier.node.destroy()
                }
            }, 0);
        } else if (box_collier.tag === 2) {
            this.scheduleOnce(() => {
                if (box_collier.node) {
                    box_collier.node.destroy()
                    this.curBallNum += this.getBallNum
                    this.ballNum.string = `${this.curBallNum}`

                    console.log(this.curBallNum)

                    this.node.setPosition(-220, 90)
                }
            }, 0);
        }
    }

    onBeginContact2(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {
            this.gameFail()
            this.scheduleOnce(() => {
                if (box_collier.node) {
                    box_collier.node.destroy()
                }
            }, 0);
        }
    }

    gameFail() {
        // 判断是否使用了技能3
        if (this.isUseSkill3 && this.reviveNum < 5) {
            this.reviveNum++
            return
        }
        if (this.isAllowDie) {
            this.revievBg.active = true
            input.off(Input.EventType.TOUCH_START, this.onTouchStart, this)
            input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this)
            director.emit("isGameOver", true)

            let bestScore = sys.localStorage.getItem('game036-bestScore')
            console.log('bestScore', bestScore)
            if (parseInt(this.curScore.string) > parseInt(bestScore)) {
                sys.localStorage.setItem('game036-bestScore', this.curScore.string)
                bestScore = sys.localStorage.getItem('game036-bestScore')
            }

            this.bestScore.string = `${bestScore}`
            this.finalBallNum.string = `${this.curBallNum}`
        }
    }

    reviveButton() {
        let ballNum = sys.localStorage.getItem('game036-ballNum')
        if (ballNum >= 20) {
            this.revievSuccess.active = true
            this.scheduleOnce(() => {
                this.revievSuccess.active = false
            }, 1)
            this.isAllowDie = false
            this.revievBg.active = false
            director.emit("isGameOver", false)
            input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)
            input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)
            sys.localStorage.setItem('game036-ballNum', parseInt(ballNum) - 20)

            this.scheduleOnce(() => {
                this.isAllowDie = true
            }, 1)
        } else {
            this.revievFail.active = true
            this.scheduleOnce(() => {
                this.revievFail.active = false
            }, 1)
        }
    }

    noReviveButton() {
        this.revievBg.active = false
        this.gameOverPopup.active = true
        let ballNum = sys.localStorage.getItem('game036-ballNum')
        sys.localStorage.setItem('game036-ballNum', parseInt(ballNum) + this.curBallNum)
    }

    returnButton() {
        director.loadScene('selectLevel')
    }

    replayButton() {
        director.loadScene('game')
    }

    skill2() {
        this.getBallNum = 2
        this.skill2Button.interactable = false
    }

    skill3() {
        this.isUseSkill3 = true
        this.skill3Button.interactable = false
    }

    skill4() {
        this.skill4Button.interactable = false
    }
}

