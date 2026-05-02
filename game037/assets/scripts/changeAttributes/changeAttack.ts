import { _decorator, Component, director, Label, Node, pingPong, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('changeAttack')
export class changeAttack extends Component {

    @property(Label)
    ballContainer: Label = null;

    @property(Label)
    curAttack: Label = null;

    onLoad() {
        // sys.localStorage.setItem("game037-ballNum", 1000)

        let ballNum = sys.localStorage.getItem("game037-ballNum")
        this.ballContainer.string = `${ballNum}`

        let attackPoint = sys.localStorage.getItem("game037-attackPoint")
        this.curAttack.string = `${attackPoint}`
    }

    changeAttack(point: number) {
        for (let i=1; i < 10; i++) {
            if (i * 2 === point) {
                let ballNum = sys.localStorage.getItem("game037-ballNum")
                if (parseInt(ballNum) >= i * 4) {

                    let attackPoint = sys.localStorage.getItem("game037-attackPoint")
                    sys.localStorage.setItem("game037-attackPoint", parseInt(attackPoint) + i*2)
                    
                    sys.localStorage.setItem("game037-ballNum", parseInt(ballNum) - i*4)

                    director.loadScene('IncreaseAttack', () => {
                        let buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccess')
                        buySuccessPopup.active = true;
                        this.scheduleOnce(() => {
                            buySuccessPopup.active = false;
                        }, 1)
                    })
                } else {
                    let buyFailPopup = director.getScene().getChildByPath('Canvas/buyFail')
                    buyFailPopup.active = true;
                    this.scheduleOnce(() => {
                        buyFailPopup.active = false;
                    }, 1)
                }
            }
        }
    }

    level1() {
        this.changeAttack(2)
    }

    level2() {
        this.changeAttack(4)
    }

    level3() {
        this.changeAttack(6)
    }

    level4() {
        this.changeAttack(8)
    }

    level5() {
        this.changeAttack(10)
    }

    level6() {
        this.changeAttack(12)
    }

    level7() {
        this.changeAttack(14)
    }

    level8() {
        this.changeAttack(16)
    }

    level9() {
        this.changeAttack(18)
    }
}


