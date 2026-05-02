import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buyProps')
export class buyProps extends Component {

    @property(Label)
    diamondNumLabel: Label = null;

    @property(Node)
    payFailPopup: Node = null;

    @property(Node)
    paySuccessPopup: Node = null;

    priceList: Array<number> = [10, 100, 200, 100, 10]

    start() {
        this.diamondNumLabel.string = sys.localStorage.getItem('game049-diamondNum')
    }

    purchaseSkill1() {
        this.purchaseSkill(1)
    }

    purchaseSkill2() {
        this.purchaseSkill(2)
    }

    purchaseSkill3() {
        this.purchaseSkill(3)
    }

    purchaseSkill4() {
        this.purchaseSkill(4)
    }

    purchaseSkill5() {
        this.purchaseSkill(5)
    }

    purchaseSkill(index: number) {
        let diamondNum = parseInt(sys.localStorage.getItem('game049-diamondNum'))
        let price = this.priceList[index - 1]
        if (diamondNum >= price) {
            sys.localStorage.setItem('game049-diamondNum', diamondNum - price)
            this.diamondNumLabel.string = sys.localStorage.getItem('game049-diamondNum')

            let skillNumber = sys.localStorage.getItem(`game049-skill${index}Num`)
            sys.localStorage.setItem(`game049-skill${index}Num`, parseInt(skillNumber) + 1)

            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    paySuccess() {
        this.paySuccessPopup.active = true;
        this.scheduleOnce(() => {
            this.paySuccessPopup.active = false;
        }, 1)
    }

    payFail() {
        this.payFailPopup.active = true;
        this.scheduleOnce(() => {
            this.payFailPopup.active = false;
        }, 1)
    }

    closeButton() {
        director.loadScene('mainPage')
    }

    buyDiamond() {
        director.loadScene('buyDiamond')
    }

    update(deltaTime: number) {

    }
}

