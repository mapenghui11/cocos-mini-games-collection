import { _decorator, BufferAsset, Button, Collider2D, Component, Contact2DType, director, Input, input, IPhysics2DContact, Label, math, Node, RigidBody2D, Sprite, sys, UIRenderer, v2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    // 当前难度等级
    createNumCount: number = 4

    // 角色当前血量
    curReviveNum: number = 0

    // 当前分数
    curScore: number = 0

    // 历史最高分
    highestScore: number = 0

    // 获得的钻石
    diamondNum: number = 0

    // 游戏是否结束
    isGameOver: boolean = false;

    // 当前待点击数字的数组
    curNumArray: Array<number> = []

    @property(Label)
    diamondNumLabel: Label = null;

    @property(Label)
    curScoreLabel: Label = null;

    @property(Label)
    highestScoreLabel: Label = null;

    onLoad() {
        let curLevel = parseInt(sys.localStorage.getItem('game041-curLevel'))
        for (let i = 1; i < 4; i++) {
            if (i * 3 === curLevel) {
                this.createNumCount = i + 3
            }
        }

        let curRole = parseInt(sys.localStorage.getItem('game041-curRole'))

        if (curRole !== 1) {
            let role = director.getScene().getChildByPath(`Canvas/allRole/role${curRole}`)
            let role1 = director.getScene().getChildByPath('Canvas/allRole/role1')
            role.active = true
            role1.active = false
        }

        console.log('当前难度:', curLevel, '生成随机数数量:', this.createNumCount, '当前角色:', curRole)
    }

    start() {
        this.createRandomNum()

        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        this.highestScore = parseInt(sys.localStorage.getItem('game041-highestScore'))

        this.curReviveNum = parseInt(sys.localStorage.getItem("game041-reviveNum"))
        let curReviveNumLabel = director.getScene().getChildByPath('Canvas/hpContainer/Label')
        curReviveNumLabel.getComponent(Label).string = `x ${this.curReviveNum}`

        director.on('roleJump', () => {
            this.curScore += this.createNumCount
            let curScoreLabel = director.getScene().getChildByPath('Canvas/curScoreLabel')
            curScoreLabel.getComponent(Label).string = `${this.curScore}`

            let rigidBody = this.node.getComponent(RigidBody2D)
            rigidBody.applyForce(v2(0, 8000), v2(0, 0), true)
            this.changeNumArray()
        }, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 3) {
            // 改变角色颜色
            this.node.getComponent(Sprite).color = math.Color.RED
            this.scheduleOnce(() => {
                this.node.getComponent(Sprite).color = math.Color.WHITE
            }, 0.6)

            // 检查角色是否死亡
            if (this.curReviveNum === 0) {
                this.isGameOver = true
                // 地图停止移动
                director.emit('isMapsMove', false)

                if (this.highestScore < this.curScore) {
                    sys.localStorage.setItem('game041-highestScore', this.curScore)
                    this.highestScore = parseInt(sys.localStorage.getItem('game041-highestScore'))
                }

                let diamondNum = sys.localStorage.getItem('game041-diamondNum')
                sys.localStorage.setItem('game041-diamondNum', parseInt(diamondNum) + this.diamondNum)

                this.curScoreLabel.string = `${this.curScore}`
                this.highestScoreLabel.string = `${this.highestScore}`
                this.diamondNumLabel.string = `${this.diamondNum}`

                sys.localStorage.setItem("game041-reviveNum", 0)
                // 设置显示弹窗
                let settlementBg = director.getScene().getChildByPath('Canvas/settlementBg')
                settlementBg.active = true
            } else {
                // 重新生成数字
                this.changeNumArray()

                this.curReviveNum -= 1
                let curReviveNumLabel = director.getScene().getChildByPath('Canvas/hpContainer/Label')
                curReviveNumLabel.getComponent(Label).string = `x ${this.curReviveNum}`
            }
        } else if (box_collier.tag === 4) {
            this.scheduleOnce(() => {
                this.diamondNum++
                box_collier.node.destroy()
            }, 0)
        }
    }

    createRandomNum() {
        for (let i = 1; i < this.createNumCount + 1; i++) {
            let num = this.getRandom(1, 3)
            let numLabel = director.getScene().getChildByPath(`Canvas/allNum/number${i}`)
            numLabel.getComponent(Label).string = `${num}`
            this.curNumArray.push(num)
        }
        director.emit("createRandomNum", this.curNumArray)
    }

    changeNumArray() {
        this.scheduleOnce(() => {
            this.curNumArray = []
            this.createRandomNum()
            for (let k = 1; k < this.createNumCount + 1; k++) {
                let button = director.getScene().getChildByPath(`Canvas/allNumContainer/number${k}`)
                button.getComponent(Button).interactable = true
            }
        }, 0.5)
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

