import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('changeSpeed')
export class changeSpeed extends Component {
    @property(Label)
    ballContainer: Label = null;

    @property(Label)
    curSpeed: Label = null;

    onLoad() {
        // sys.localStorage.setItem("game037-ballNum", 1000)

        let ballNum = sys.localStorage.getItem("game037-ballNum")
        this.ballContainer.string = `${ballNum}`

        let speedPoint = sys.localStorage.getItem("game037-speedPoint")
        this.curSpeed.string = `${speedPoint}`
    }

    changeSpeed(point: number) {
        for (let i=1; i < 10; i++) {
            if (i * 2 === point) {
                let ballNum = sys.localStorage.getItem("game037-ballNum")
                if (parseInt(ballNum) >= i * 4) {

                    let attackPoint = sys.localStorage.getItem("game037-speedPoint")
                    sys.localStorage.setItem("game037-speedPoint", parseInt(attackPoint) + i*2)
                    
                    sys.localStorage.setItem("game037-ballNum", parseInt(ballNum) - i*4)

                    director.loadScene('IncreaseDistance', () => {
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
        this.changeSpeed(2)
    }

    level2() {
        this.changeSpeed(4)
    }

    level3() {
        this.changeSpeed(6)
    }

    level4() {
        this.changeSpeed(8)
    }

    level5() {
        this.changeSpeed(10)
    }

    level6() {
        this.changeSpeed(12)
    }

    level7() {
        this.changeSpeed(14)
    }

    level8() {
        this.changeSpeed(16)
    }

    level9() {
        this.changeSpeed(18)
    }

}
