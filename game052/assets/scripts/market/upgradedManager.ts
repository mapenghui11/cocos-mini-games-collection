import { _decorator, Component, director, Label, Node, sys, tween, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('upgradedManager')
export class upgradedManager extends Component {

    buySuccessPopup: Node = null;

    @property(Node)
    coinNumLabel: Node = null;

    start() {
        let attackLevel = parseInt(sys.localStorage.getItem('game052-attackLevel'))
        let bulletLevel = parseInt(sys.localStorage.getItem('game052-bulletLevel'))

        if (attackLevel > 0) {
            for (let i = 1; i < 5; i++) {
                if (i <= attackLevel) {
                    director.getScene().getChildByPath(`Canvas/attackPoint/button0${i}`).active = false
                    director.getScene().getChildByPath(`Canvas/attackPoint/upgraded0${i}`).active = true
                }
            }
        }

        if (bulletLevel > 0) {
            for (let i = 1; i < 5; i++) {
                if (i <= bulletLevel) {
                    director.getScene().getChildByPath(`Canvas/bullet/button0${i}`).active = false
                    director.getScene().getChildByPath(`Canvas/bullet/upgraded0${i}`).active = true
                }
            }
        }

        let coinNum = sys.localStorage.getItem('game052-goldCoinNum')
        this.coinNumLabel.getComponent(Label).string = coinNum
    }

    update(deltaTime: number) {

    }

    revive() {
        let goldCoinNum = parseInt(sys.localStorage.getItem('game052-goldCoinNum'))
        if (goldCoinNum >= 10) {
            let reviveNum = parseInt(sys.localStorage.getItem('game052-reviveNum'))
            sys.localStorage.setItem('game052-reviveNum', reviveNum + 1)

            sys.localStorage.setItem('game052-goldCoinNum', goldCoinNum - 10)

            this.buySuccess()
        } else {
            this.buyFail()
        }
    }

    attack() {
        let attackLevel = parseInt(sys.localStorage.getItem('game052-attackLevel'))
        let goldCoinNum = parseInt(sys.localStorage.getItem('game052-goldCoinNum'))

        let price = (attackLevel + 1) * 50

        if (goldCoinNum >= price) {
            sys.localStorage.setItem('game052-attackLevel', attackLevel + 1)
            sys.localStorage.setItem('game052-goldCoinNum', goldCoinNum - price)

            this.buySuccess()
        } else {
            this.buyFail()
        }
    }

    bullet() {
        let bulletLevel = parseInt(sys.localStorage.getItem('game052-bulletLevel'))
        let goldCoinNum = parseInt(sys.localStorage.getItem('game052-goldCoinNum'))

        let price = (bulletLevel + 1) * 50
        
        if (goldCoinNum >= (bulletLevel + 1) * 50) {
            sys.localStorage.setItem('game052-bulletLevel', bulletLevel + 1)
            sys.localStorage.setItem('game052-goldCoinNum', goldCoinNum - price)
            this.buySuccess()
        } else {
            this.buyFail()
        }
    }

    buySuccess() {
        director.loadScene('market', () => {

            let buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccess')
            buySuccessPopup.active = true

            this.scheduleOnce(() => {
                buySuccessPopup.active = false
            }, 1)
        })
    }

    buyFail() {
        tween(this.coinNumLabel)
            .to(0.08, { position: new Vec3(160 + 20, 0, 0) })
            .to(0.08, { position: new Vec3(160 - 40, 0, 0) })
            .to(0.08, { position: new Vec3(160 + 20, 0, 0) })
            .to(0.08, { position: new Vec3(160, 0, 0) })
            .start();
    }

    back() {
        director.loadScene('mainPage')
    }

    buyCoin() {
        director.loadScene('buyCoin')
    }
}

