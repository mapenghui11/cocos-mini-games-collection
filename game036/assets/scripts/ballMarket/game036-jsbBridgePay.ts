import { _decorator, Button, Component, director, native, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('game036_jsbBridgePay')
export class game036_jsbBridgePay extends Component {
    level: string = '0';

    @property(Node)
    allLevelButton: Node = null;

    addStarLever: { [key: string]: number } = {
        "1": 10,
        "2": 20,
        "3": 30,
        "4": 50,
        "5": 70,
        "6": 100,
        "7": 150,
        "8": 200,
        "9": 300,
        "10": 500,
        "11": 1000,
    };

    start() {

        console.log(native.bridge)

        native.bridge.onNative = (tag: string, result: string): void => {

            console.log(`监听到原生回调: ${result}`)

            let starNum = sys.localStorage.getItem('game036-ballNum');

            if (result == '0') {
                let loadPage = director.getScene().getChildByPath('Canvas/loadingBg')
                if (loadPage) {
                    loadPage.active = false;
                    this.setAllButtons(true)
                }

                let payFailPopup = director.getScene().getChildByPath('Canvas/payFail')
                if (payFailPopup) {
                    payFailPopup.active = true;
                    this.scheduleOnce(() => {
                        payFailPopup.active = false;
                    }, 1)
                }
            } else if (result === '1') {

                // 获取对应档位的金币钻石数量
                let addStarValues = this.addStarLever[this.level];

                console.log(`ball: ${addStarValues}`);

                if (addStarValues) {

                    let newStarsNum = parseInt(starNum) + addStarValues;
                    console.log(`增加后的ball数量: ${newStarsNum}`)

                    sys.localStorage.setItem("game036-ballNum", `${newStarsNum}`);

                    let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
                    if (loadPage) {
                        loadPage.active = false;
                        this.setAllButtons(true)
                    }

                    director.loadScene('ballMarket', () => {

                        let paySuccessPopup = director.getScene().getChildByPath('Canvas/paySuccess')
                        if (paySuccessPopup) {
                            paySuccessPopup.active = true;
                            this.scheduleOnce(() => {
                                paySuccessPopup.active = false;
                            }, 1)
                        }
                    })
                }
            }
        }
    }

    sendLevelMessage(level: string) {
        this.level = level
        console.log('档位' + this.level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
        if (loadPage) {
            loadPage.active = true;
            this.setAllButtons(false)
        }
        try {
            native.bridge.sendToNative('pingguofu', level);
            console.log(`向原生发送消息: ${level}`);
        } catch (error) {
            console.log('未响应');
            console.log(error)
        }
    }

    setAllButtons(isAllowOnclick:boolean) {

        for (let i = 1; i < 12; i++) {
            let level = director.getScene().getChildByPath(`Canvas/allLevel/level${i}`)
            level.getComponent(Button).interactable = isAllowOnclick
        }

        let backButton = director.getScene().getChildByPath(`Canvas/backButton`)
        backButton.getComponent(Button).interactable = isAllowOnclick
    }

    onPgzfClick1() {
        this.sendLevelMessage('1')
    }

    onPgzfClick2() {
        this.sendLevelMessage('2')
    }

    onPgzfClick3() {
        this.sendLevelMessage('3')
    }

    onPgzfClick4() {
        this.sendLevelMessage('4')
    }

    onPgzfClick5() {
        this.sendLevelMessage('5')
    }

    onPgzfClick6() {
        this.sendLevelMessage('6')
    }

    onPgzfClick7() {
        this.sendLevelMessage('7')
    }

    onPgzfClick8() {
        this.sendLevelMessage('8')
    }

    onPgzfClick9() {
        this.sendLevelMessage('9')
    }

    onPgzfClick10() {
        this.sendLevelMessage('10')
    }

    onPgzfClick11() {
        this.sendLevelMessage('11')
    }
}

