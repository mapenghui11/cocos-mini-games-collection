import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buyPropsEvent')
export class buyPropsEvent extends Component {
    
    @property(Label)
    starNumLabel: Label = null;

    @property(Node)
    payFailPopup: Node = null;

    @property(Node)
    paySuccessPopup: Node = null;

    priceList: Array<number> = [10, 30, 50, 80]

    onLoad() {
        let starNumber = sys.localStorage.getItem('game028-starNum')
        this.starNumLabel.string = starNumber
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
        let starNumber = sys.localStorage.getItem('game028-starNum')
        if (parseInt(starNumber) >= this.priceList[0]) {
            sys.localStorage.setItem('game028-starNum', starNumber - this.priceList[0])
            this.starNumLabel.string = sys.localStorage.getItem('game028-starNum')

            let skill1Number = sys.localStorage.getItem('game028-skill1Num')
            sys.localStorage.setItem('game028-skill1Num', parseInt(skill1Number) + 1)

            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill2() {
        let starNumber = sys.localStorage.getItem('game028-starNum')
        if (parseInt(starNumber) >= this.priceList[1]) {
            sys.localStorage.setItem('game028-starNum', starNumber - this.priceList[1])
            this.starNumLabel.string = sys.localStorage.getItem('game028-starNum')

            let skill2Number = sys.localStorage.getItem('game028-skill2Num')
            sys.localStorage.setItem('game028-skill2Num', parseInt(skill2Number) + 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill3() {
        let starNumber = sys.localStorage.getItem('game028-starNum')
        if (parseInt(starNumber) >= this.priceList[2]) {
            sys.localStorage.setItem('game028-starNum', starNumber - this.priceList[2])
            this.starNumLabel.string = sys.localStorage.getItem('game028-starNum')

            let skill3Number = sys.localStorage.getItem('game028-skill3Num')
            sys.localStorage.setItem('game028-skill3Num', parseInt(skill3Number) + 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill4() {
        let starNumber = sys.localStorage.getItem('game028-starNum')
        if (parseInt(starNumber) >= this.priceList[3]) {
            sys.localStorage.setItem('game028-starNum', starNumber - this.priceList[3])
            this.starNumLabel.string = sys.localStorage.getItem('game028-starNum')

            let skill4Number = sys.localStorage.getItem('game028-skill4Num')
            sys.localStorage.setItem('game028-skill4Num', parseInt(skill4Number) + 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    buyStar() {
        director.loadScene('starMarket')
    }

    backToSelectLevel2() {
        director.loadScene("selectLevel2")
    }
}

