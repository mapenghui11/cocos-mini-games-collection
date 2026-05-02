import { _decorator, Collider2D, Component, Contact2DType, director, Input, input, IPhysics2DContact, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    collider: Collider2D = null;

    isTouching: boolean = false;

    moveSpeed: number = 250;

    start() {
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

        this.collider = this.node.getComponent(Collider2D)
        this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        director.on('gameSuccess', () => {
            this.gameOver('success')
        }, this)

        director.on('revive', () => {
            director.emit("isGameOver", false)
            director.getScene().getChildByPath('Canvas/failPopup').active = false
            input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)
            input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

            this.scheduleOnce(() => {
                this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)
            }, 2)
        }, this)
    }

    onTouchStart() {
        this.isTouching = true;
    }

    onTouchEnd() {
        this.isTouching = false;
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 0) {
            this.gameOver('fail')
        }
    }

    update(deltaTime: number) {
        if (this.isTouching) {
            this.node.setPosition(0, this.node.position.y + this.moveSpeed * deltaTime);
        } else {
            this.node.setPosition(0, this.node.position.y - this.moveSpeed * deltaTime);
        }
    }

    gameOver(result: string) {
        director.emit("isGameOver", true)

        let popup = director.getScene().getChildByPath(`Canvas/${result}Popup`)
        let curScoreLabel = popup.getChildByName('curScore').getComponent(Label)
        let bestScoreLabel = popup.getChildByName('bestScore').getComponent(Label)

        let curScoreLabel2 = director.getScene().getChildByPath('Canvas/curScoreLabel')
        let curScore = parseInt(curScoreLabel2.getComponent(Label).string)

        input.off(Input.EventType.TOUCH_START, this.onTouchStart, this)
        input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this)

        this.collider.off(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        let bg = director.getScene().getChildByPath('Canvas/bg')

        let curLevel = parseInt(sys.localStorage.getItem('game055-curLevel'))

        // 计算进度
        let totalLength = curLevel * 5 * 640
        let schedule = Math.floor(-bg.position.x / totalLength * 100)

        // 刷新最高分
        let bestScore = sys.localStorage.getItem(`game055-bestScore${curLevel}`)
        if (curScore > parseInt(bestScore)) {
            sys.localStorage.setItem(`game055-bestScore${curLevel}`, curScore)
            bestScore = sys.localStorage.getItem(`game055-bestScore${curLevel}`)
        }

        curScoreLabel.string = `${curScore}`
        bestScoreLabel.string = `${bestScore}`

        popup.active = true

        // 增加游戏中获取的龙珠
        let ballNum = sys.localStorage.getItem('game055-ballNum')
        let addBallNum = curLevel === 0 ? Math.floor(curScore / 20) : Math.floor(schedule / 10)
        sys.localStorage.setItem('game055-ballNum', parseInt(ballNum) + addBallNum)

        if (curLevel !== 0) {
            sys.localStorage.setItem(`game055-schedule${curLevel}`, schedule)

            if (result === 'success') {
                let unlockLevel = sys.localStorage.getItem("game055-unlockLevel")
                if (!unlockLevel.includes(curLevel + 1)) {
                    let unlockLevelsArr = JSON.parse(unlockLevel)
                    unlockLevelsArr.push(curLevel + 1)
                    sys.localStorage.setItem('game055-unlockLevel', JSON.stringify(unlockLevelsArr))
                }
            }
        }
    }
}

