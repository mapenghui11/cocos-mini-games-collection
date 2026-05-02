import { _decorator, Button, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

declare global {
    interface Window {
        wancheng: (result) => void;
    }
}

window.wancheng = (result) => {
    console.log(`result: ${result}`);

    const paymentManagerInstance = game040_paymentManager.getInstance();
    paymentManagerInstance.handlePaymentResult.call(paymentManagerInstance, result);
};

@ccclass('game040_paymentManager')
export class game040_paymentManager extends Component {
    level: string = '0';

    addStarLever: { [key: string]: number } = {
        "0.99": 10,
        "1.99": 20,
        "2.99": 30,
        "3.99": 40,
        "4.99": 50,
        "7.99": 80,
        "9.99": 100,
        "12.99": 130,
        "14.99": 150,
        "19.99": 200,
        "29.99": 300,
        "39.99": 400,
        "49.99": 500,
        "69.99": 700,
        "79.99": 800,
        "99.99": 1000,
    };

    private static _instance: game040_paymentManager | null = null;

    public static getInstance(): game040_paymentManager {

        if (!game040_paymentManager._instance) {
            game040_paymentManager._instance = new game040_paymentManager();
        }
        return game040_paymentManager._instance;
    }

    private constructor() {
        super();
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${game040_paymentManager.getInstance().level}, result: ${result}`)

        let starNum = sys.localStorage.getItem('game040-coinNum');

        if (starNum === null) {
            starNum = 0;
        }

        console.log(`当前star: ${starNum}, 类型: ${typeof starNum},`)

        if (result === '0') {

            let loadPage = director.getScene().getChildByPath('Canvas/loadingBg')
            if (loadPage) {
                loadPage.active = false;
                this.setAllButtons(true)
            }

            console.log(`Level: ${game040_paymentManager.getInstance().level}支付失败`);

            let payFailPopup = director.getScene().getChildByPath('Canvas/payFail')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }

        } else if (result === '1') {

            console.log(`Level: ${game040_paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addStarValues = this.addStarLever[game040_paymentManager.getInstance().level];

            console.log(`Star: ${addStarValues}`);

            if (addStarValues) {

                let newStarsNum = parseInt(starNum) + addStarValues;
                console.log(`增加后的star数量: ${newStarsNum}`)

                sys.localStorage.setItem("game040-coinNum", newStarsNum);

                let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
                if (loadPage) {
                    loadPage.active = false;
                    this.setAllButtons(true)
                }

                director.loadScene('buyCoin', () => {

                    let paySuccessPopup = director.getScene().getChildByPath('Canvas/paySuccess')
                    if (paySuccessPopup) {
                        paySuccessPopup.active = true;
                        this.scheduleOnce(() => {
                            paySuccessPopup.active = false;
                        }, 1)
                    }
                })
            } else {
                console.log(`Level ${game040_paymentManager.getInstance().level} 不存在于 addDiamondLever 中`);
            }
        }
    }

    sendLevelMessage(level: string) {
        game040_paymentManager.getInstance().level = level;
        console.log('档位' + game040_paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
        if (loadPage) {
            loadPage.active = true;
            this.setAllButtons(false)
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage(level);
            }
        } catch (error) {
            console.log('未响应');
            console.log(error)
        }
    }

    onPgzfClick1() {
        this.sendLevelMessage('0.99')
    }

    onPgzfClick2() {
        this.sendLevelMessage('1.99')
    }

    onPgzfClick3() {
        this.sendLevelMessage('2.99')
    }

    onPgzfClick4() {
        this.sendLevelMessage('3.99')
    }

    onPgzfClick5() {
        this.sendLevelMessage('4.99')
    }

    onPgzfClick6() {
        this.sendLevelMessage('7.99')
    }

    onPgzfClick7() {
        this.sendLevelMessage('9.99')
    }

    onPgzfClick8() {
        this.sendLevelMessage('12.99')
    }

    onPgzfClick9() {
        this.sendLevelMessage('14.99')
    }

    onPgzfClick10() {
        this.sendLevelMessage('19.99')
    }

    onPgzfClick11() {
        this.sendLevelMessage('29.99')
    }

    onPgzfClick12() {
        this.sendLevelMessage('39.99')
    }

    onPgzfClick13() {
        this.sendLevelMessage('49.99')
    }

    onPgzfClick14() {
        this.sendLevelMessage('69.99')
    }

    onPgzfClick15() {
        this.sendLevelMessage('79.99')
    }

    onPgzfClick16() {
        this.sendLevelMessage('99.99')
    }

    setAllButtons(isAllowOnclick:boolean) {

        for (let i = 1; i < 17; i++) {
            let button = director.getScene().getChildByPath(`Canvas/allLevel/level${i}`)
            button.getComponent(Button).interactable = isAllowOnclick;
        }

        let backButton = director.getScene().getChildByPath(`Canvas/backButton`)
        backButton.getComponent(Button).interactable = isAllowOnclick
    }
}


