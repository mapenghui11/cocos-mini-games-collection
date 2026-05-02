import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('purchasePropsEvent')
export class purchasePropsEvent extends Component {
    @property(Label)
    ballNumLabel: Label = null;

    @property(Node)
    payFailPopup: Node = null;

    @property(Node)
    paySuccessPopup: Node = null;

    priceList: Array<number> = [100, 200, 300, 400]

    onLoad() {
        let ballNumber = sys.localStorage.getItem('game036-ballNum')
        this.ballNumLabel.string = ballNumber.toString()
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

    purchaseSkill1() {
        let skill1Number = sys.localStorage.getItem('game036-skill1Num')
        if (parseInt(skill1Number) === 1) {
            return
        }
        let ballNumber = sys.localStorage.getItem('game036-ballNum')
        if (parseInt(ballNumber) >= this.priceList[0]) {

            sys.localStorage.setItem('game036-ballNum', ballNumber - this.priceList[0])
            this.ballNumLabel.string = sys.localStorage.getItem('game036-ballNum')

            if (skill1Number === null) {
                sys.localStorage.setItem('game036-skill1Num', 0)
                skill1Number = sys.localStorage.getItem('game036-skill1Num')
            }

            sys.localStorage.setItem('game036-skill1Num', 1)

            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill2() {
        let skill2Number = sys.localStorage.getItem('game036-skill2Num')
        if (parseInt(skill2Number) === 1) {
            return
        }
        let ballNumber = sys.localStorage.getItem('game036-ballNum')
        if (parseInt(ballNumber) >= this.priceList[1]) {
            sys.localStorage.setItem('game036-ballNum', ballNumber - this.priceList[1])
            this.ballNumLabel.string = sys.localStorage.getItem('game036-ballNum')

            let skill2Number = sys.localStorage.getItem('game036-skill2Num')
            if (skill2Number === null) {
                sys.localStorage.setItem('game036-skill2Num', 0)
                skill2Number = sys.localStorage.getItem('game036-skill2Num')
            }
            sys.localStorage.setItem('game036-skill2Num', 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill3() {
        let skill3Number = sys.localStorage.getItem('game036-skill3Num')
        if (parseInt(skill3Number) === 1) {
            return
        }
        let ballNumber = sys.localStorage.getItem('game036-ballNum')
        if (parseInt(ballNumber) >= this.priceList[2]) {
            sys.localStorage.setItem('game036-ballNum', ballNumber - this.priceList[2])
            this.ballNumLabel.string = sys.localStorage.getItem('game036-ballNum')

            let skill3Number = sys.localStorage.getItem('game036-skill3Num')
            if (skill3Number === null) {
                sys.localStorage.setItem('game036-skill3Num', 0)
                skill3Number = sys.localStorage.getItem('game036-skill3Num')
            }
            sys.localStorage.setItem('game036-skill3Num', 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill4() {
        let skill4Number = sys.localStorage.getItem('game036-skill4Num')
        if (parseInt(skill4Number) === 1) {
            return
        }
        let ballNumber = sys.localStorage.getItem('game036-ballNum')
        if (parseInt(ballNumber) >= this.priceList[3]) {
            sys.localStorage.setItem('game036-ballNum', ballNumber - this.priceList[3])
            this.ballNumLabel.string = sys.localStorage.getItem('game036-ballNum')

            let skill4Number = sys.localStorage.getItem('game036-skill4Num')
            if (skill4Number === null) {
                sys.localStorage.setItem('game036-skill4Num', 0)
                skill4Number = sys.localStorage.getItem('game036-skill4Num')
            }
            sys.localStorage.setItem('game036-skill4Num', 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    buyBall() {
        director.loadScene('starMarket')
    }

    backButton() {
        director.loadScene('selectLevel')
    }
}


