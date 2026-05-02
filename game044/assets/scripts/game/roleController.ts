import { _decorator, Animation, BufferAsset, Button, Collider2D, Component, Contact2DType, director, Input, input, IPhysics2DContact, Label, Node, NodeEventType, RigidBody2D, sys, v2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    scale: number = 0.3

    // 触发跳跃所需的长按时间
    targetChargeTime: number = 0.5

    // 跳跃时长
    jumpTime: number = 2

    // 跳跃时施加的力
    jumpForce: number = 10000

    // 是否开始跳跃
    startJump: boolean = false

    // 开始触碰屏幕的时间戳
    touchStartTime: number = 0;

    moveSpeed: number = 6

    allowMoveRight: boolean = false

    allowMoveLeft: boolean = false

    animation: Animation = null;

    isLeftButtonPressed: boolean = false;
    isRightButtonPressed: boolean = false;

    skillAp: { [key: string]: number } = {
        1: 40,
        2: 100,
        3: 20
    }

    skillScope: { [key: string]: number } = {
        1: 200,
        2: 300,
        3: 200
    }

    curCoinNum: number = 0;

    @property(Node)
    bg: Node = null;

    @property(Node)
    settlementBg: Node = null;

    @property(Node)
    curAngryRage: Node = null;

    @property(Node)
    leftMoveButton: Node = null;

    @property(Node)
    rightMoveButton: Node = null;

    @property(Label)
    goinCoinLabel: Label = null;

    onLoad() {
        for (let i = 1; i < 4; i++) {
            let skillIndex = parseInt(sys.localStorage.getItem(`game044-skill${i}Index`))
            console.log(`技能: ${i}, 等級: ${skillIndex}`)
            if (0 < skillIndex && skillIndex <= 10) {
                this.skillAp[i] += 20
                this.skillScope[i] += 200
            }
        }

        console.log(`当前攻击力：${this.skillAp[1]}, ${this.skillAp[2]}, ${this.skillAp[3]}, 
    当前攻击范围：${this.skillScope[1]}, ${this.skillScope[2]}, ${this.skillScope[3]}`)
    }

    start() {
        this.animation = this.node.getComponent(Animation)

        this.rightMoveButton.on(NodeEventType.TOUCH_START, this.onRightMoveButtonTouchStart, this)
        this.rightMoveButton.on(NodeEventType.TOUCH_END, this.onRightMoveButtonTouchEnd, this)

        this.leftMoveButton.on(NodeEventType.TOUCH_START, this.onLeftMoveButtonTouchStart, this)
        this.leftMoveButton.on(NodeEventType.TOUCH_END, this.onLeftMoveButtonTouchEnd, this)

        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        director.on('destroyEnemy', () => {
            let curPos = this.curAngryRage.position
            if (curPos.x >= 150) {
                return
            }
            this.curAngryRage.setPosition(curPos.x + 2, curPos.y)

        }, this)

        director.on('roleHurt', () => {
            let curPos = this.curAngryRage.position
            if (curPos.x <= -160) {
                this.gameOver('fail')
                return
            }
            this.curAngryRage.setPosition(curPos.x - 5, curPos.y)
        }, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 4) {
            this.scheduleOnce(() => {
                box_collier.node.destroy()
                this.curCoinNum++
                this.goinCoinLabel.string = `${this.curCoinNum}`
            }, 0)
        }
    }

    gameOver(result: string) {
        let popup = this.settlementBg.getChildByName(`${result}`)
        popup.active = true
        this.settlementBg.active = true

        // 显示当前距离
        let curDistance = Math.floor(this.node.position.x) + 15
        let distance = this.settlementBg.getChildByPath('distance/Label')
        distance.getComponent(Label).string = `${curDistance}`

        let highestScore = parseInt(sys.localStorage.getItem('game044-highestScore'))
        if (curDistance > highestScore) {
            sys.localStorage.setItem('game044-highestScore', curDistance)
        }

        // 显示获得的金币
        let coinNumLabel = this.settlementBg.getChildByPath('coinNum/Label').getComponent(Label)
        coinNumLabel.string = `${this.curCoinNum}`

        let coinNum = parseInt(sys.localStorage.getItem('game044-coinNum'))
        sys.localStorage.setItem('game044-coinNum', coinNum + this.curCoinNum)

        this.moveSpeed = 0
        this.animation.play('stand')

        // 结束玩家对角色的控制
        this.rightMoveButton.off(NodeEventType.TOUCH_START, this.onRightMoveButtonTouchStart, this)
        this.rightMoveButton.off(NodeEventType.TOUCH_END, this.onRightMoveButtonTouchEnd, this)

        this.leftMoveButton.off(NodeEventType.TOUCH_START, this.onLeftMoveButtonTouchStart, this)
        this.leftMoveButton.off(NodeEventType.TOUCH_END, this.onLeftMoveButtonTouchEnd, this)

        input.off(Input.EventType.TOUCH_START, this.onTouchStart, this)
        input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this)

        for (let i = 1; i < 4; i++) {
            let skillButton = director.getScene().getChildByPath(`Canvas/emptyNode/allSkillButton/skill${i}Button`).getComponent(Button)
            skillButton.interactable = false
        }

        director.emit('gameOver')
    }

    // 檢查是否有攻擊動畫正在播放
    isAttackAniPlaying(): boolean {
        return this.animation.getState('skill1')?.isPlaying || 
               this.animation.getState('skill2')?.isPlaying || 
               this.animation.getState('skill3')?.isPlaying;
    }

    onRightMoveButtonTouchStart() {
        if (this.isLeftButtonPressed) {
            return; 
        }
        this.isRightButtonPressed = true
        this.node.setScale(this.scale, this.scale)

        if (this.isAttackAniPlaying()) {
            this.animation.once(Animation.EventType.FINISHED, () => {
                this.animation.play('move')
            }, this);
        } else {
            this.animation.play('move')
        }

        this.allowMoveRight = true
    }

    onRightMoveButtonTouchEnd() {
        this.animation.play('stand')
        this.allowMoveRight = false
        this.isRightButtonPressed = false
    }


    onLeftMoveButtonTouchStart() {
        if (this.isRightButtonPressed) {
            return; 
        }
        this.isLeftButtonPressed = true
        this.node.setScale(-this.scale, this.scale)

        if (this.isAttackAniPlaying()) {
            this.animation.once(Animation.EventType.FINISHED, () => {
                this.animation.play('move')
            }, this);
        } else {
            this.animation.play('move')
        }

        this.allowMoveLeft = true
    }

    onLeftMoveButtonTouchEnd() {
        this.animation.play('stand')
        this.allowMoveLeft = false
        this.isLeftButtonPressed = false
    }

    onTouchStart() {
        this.touchStartTime = Date.now();
    }

    onTouchEnd() {
        let touchEndTime = Date.now();
        let chargeTime = (touchEndTime - this.touchStartTime) / 1000;

        if (chargeTime >= this.targetChargeTime && this.node.scale.x > 0) {

            this.animation.play('move')
            this.startJump = true

            let rigidBody = this.node.getComponent(RigidBody2D)
            rigidBody.applyForce(v2(this.jumpForce / 2, this.jumpForce), v2(0, 0), true)

            this.scheduleOnce(() => {
                this.startJump = false
                this.animation.play('stand')
            }, this.jumpTime)
        }
    }

    update(deltaTime: number) {
        let curPos = this.node.position
        if (this.allowMoveRight) {
            this.node.setPosition(curPos.x + this.moveSpeed, curPos.y)
        } else if (this.allowMoveLeft && curPos.x >= 0) {
            this.node.setPosition(curPos.x - this.moveSpeed, curPos.y)
        }
    }

    skill1Button() {
        this.skill(1, 10)
        director.getScene().getChildByPath('Canvas/emptyNode/allSkillButton/skill1Button')
    }

    skill2Button() {
        this.skill(2, 30)
    }

    skill3Button() {
        this.skill(3, 2)
    }

    skill(num: number, cooldownTime: number) {
        let skillButton = director.getScene().getChildByPath(`Canvas/emptyNode/allSkillButton/skill${num}Button`)
        skillButton.getComponent(Button).interactable = false

        // 显示倒计时
        let label = skillButton.getChildByName('Label')
        label.active = true

        let remainingTime = cooldownTime
        let interval = setInterval(() => {
            remainingTime--;

            if (remainingTime > 0) {
                label.getComponent(Label).string = `${remainingTime}`;
            } else {
                clearInterval(interval);
                skillButton.getComponent(Button).interactable = true
                label.getComponent(Label).string = `${remainingTime}`;
                label.active = false
            }
        }, 1000);

        this.animation.play(`skill${num}`)
        this.animation.once(Animation.EventType.FINISHED, () => {
            let direction = this.node.scale.x > 0 ? 1 : -1
            director.emit('useSkill', this.skillAp[num], this.skillScope[num], direction)
            this.animation.play('stand')
        }, this)


    }
}

