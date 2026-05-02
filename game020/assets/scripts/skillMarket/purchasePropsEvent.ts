import { _decorator, Component, Label, Node, sys, director} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('purchasePropsEvent')
export class purchasePropsEvent extends Component {

    @property(Label)
    starNumLabel: Label = null;

    @property(Node)
    payFailPopup: Node = null;

    @property(Node)
    paySuccessPopup: Node = null;

    priceList: Array<number> = [10, 400, 100, 500, 300, 800]

    onLoad() {
        // sys.localStorage.setItem('game020-starNumber', 1000)

        let starNumber = sys.localStorage.getItem('game020-starNumber')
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
        let starNumber = sys.localStorage.getItem('game020-starNumber')
        if (parseInt(starNumber) >= this.priceList[0]) {
            sys.localStorage.setItem('game020-starNumber', starNumber - this.priceList[0])
            this.starNumLabel.string = sys.localStorage.getItem('game020-starNumber')

            let skill1Number = sys.localStorage.getItem('game020-skill1Num')
            sys.localStorage.setItem('game020-skill1Num', parseInt(skill1Number) + 1)

            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill2() {
        let starNumber = sys.localStorage.getItem('game020-starNumber')
        if (parseInt(starNumber) >= this.priceList[1]) {
            sys.localStorage.setItem('game020-starNumber', starNumber - this.priceList[1])
            this.starNumLabel.string = sys.localStorage.getItem('game020-starNumber')

            let skill2Number = sys.localStorage.getItem('game020-skill2Num')
            sys.localStorage.setItem('game020-skill2Num', parseInt(skill2Number) + 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill3() {
        let starNumber = sys.localStorage.getItem('game020-starNumber')
        if (parseInt(starNumber) >= this.priceList[2]) {
            sys.localStorage.setItem('game020-starNumber', starNumber - this.priceList[2])
            this.starNumLabel.string = sys.localStorage.getItem('game020-starNumber')

            let skill3Number = sys.localStorage.getItem('game020-skill3Num')
            sys.localStorage.setItem('game020-skill3Num', parseInt(skill3Number) + 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill4() {
        let starNumber = sys.localStorage.getItem('game020-starNumber')
        if (parseInt(starNumber) >= this.priceList[3]) {
            sys.localStorage.setItem('game020-starNumber', starNumber - this.priceList[3])
            this.starNumLabel.string = sys.localStorage.getItem('game020-starNumber')

            let skill4Number = sys.localStorage.getItem('game020-skill4Num')
            sys.localStorage.setItem('game020-skill4Num', parseInt(skill4Number) + 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill5() {
        let starNumber = sys.localStorage.getItem('game020-starNumber')
        if (parseInt(starNumber) >= this.priceList[4]) {
            sys.localStorage.setItem('game020-starNumber', starNumber - this.priceList[4])
            this.starNumLabel.string = sys.localStorage.getItem('game020-starNumber')

            let skill5Number = sys.localStorage.getItem('game020-skill5Num')
            sys.localStorage.setItem('game020-skill5Num', parseInt(skill5Number) + 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    purchaseSkill6() {
        let starNumber = sys.localStorage.getItem('game020-starNumber')
        if (parseInt(starNumber) >= this.priceList[5]) {
            sys.localStorage.setItem('game020-starNumber', starNumber - this.priceList[5])
            this.starNumLabel.string = sys.localStorage.getItem('game020-starNumber')

            let skill6Number = sys.localStorage.getItem('game020-skill6Num')
            sys.localStorage.setItem('game020-skill6Num', parseInt(skill6Number) + 1)
            this.paySuccess()
        } else {
            this.payFail()
        }
    }

    buyStar() {
        director.loadScene('starMarket')
    }
}


