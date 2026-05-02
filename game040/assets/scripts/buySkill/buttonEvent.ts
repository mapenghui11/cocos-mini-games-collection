import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    coinNumLabel: Label = null;

    @property(Node)
    buyFailPopup: Node = null;

    @property(Node)
    buySuccessPopup: Node = null;

    onLoad() {
        for (let i = 1; i < 4; i++) {
            let skillNum = sys.localStorage.getItem(`game040-skill${i}Num`)
            if (skillNum === null) {
                sys.localStorage.setItem(`game040-skill${i}Num`, 0)
            }
        }

        let coinNum = sys.localStorage.getItem('game040-coinNum')
        this.coinNumLabel.string = `${coinNum}`
    }

    buySkill1() {
        this.buySkill(1, 30)
    }

    buySkill2() {
        this.buySkill(2, 40)
    }

    buySkill3() {
        this.buySkill(3, 50)
    }

    buySkill(index: number, price: number) {
        let curCoinNum = parseInt(sys.localStorage.getItem('game040-coinNum'))
        if (curCoinNum >= price) {
            sys.localStorage.setItem('game040-coinNum', curCoinNum - price)

            let skillNum = parseInt(sys.localStorage.getItem(`game040-skill${index}Num`))
            sys.localStorage.setItem(`game040-skill${index}Num`, skillNum + 1)

            director.loadScene('buySkill', () => {
                let buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccessPopup')
                buySuccessPopup.active = true;
                this.scheduleOnce(() => {
                    buySuccessPopup.active = false;
                }, 1)
            })
        } else {
            let buyFailPopup = director.getScene().getChildByPath('Canvas/buyFailPopup')
            buyFailPopup.active = true;
            this.scheduleOnce(() => {
                buyFailPopup.active = false;
            }, 1)
        }
    }

    back() {
        director.loadScene('selectLevel')
    }

    buyCoin() {
        director.loadScene('buyCoin')
    }

}


