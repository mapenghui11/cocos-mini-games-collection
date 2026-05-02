import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

declare global {
    interface Window {
        wancheng: (result) => void;
    }
}

window.wancheng = (result) => {
    console.log(`result: ${result}`);

    // 将返回结果传递到类中的方法进行处理
    const paymentManagerInstance = game012_paymentManager.getInstance();
    paymentManagerInstance.handlePaymentResult.call(paymentManagerInstance, result);
};

@ccclass('game012_paymentManager')
export class game012_paymentManager extends Component {

    level: string = '0';

    addDiamondLever: { [key: string]: number } = {
        "1": 100,
        "2": 200,
        "3": 300,
        "4": 500,
        "5": 720,
        "6": 960,
        "7": 1600,
        "8": 2200,
        "9": 3600,
        "10": 6000,
        "11": 12500,
    };

    private static _instance: game012_paymentManager | null = null;

    public static getInstance(): game012_paymentManager {

        if (!game012_paymentManager._instance) {
            game012_paymentManager._instance = new game012_paymentManager();
        }
        return game012_paymentManager._instance;
    }

    private constructor() {
        super();
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${game012_paymentManager.getInstance().level}, result: ${result}`)

        let diamondNum = sys.localStorage.getItem('game012-goldNum');

        if (diamondNum === null) {
            diamondNum = 0;
        }

        console.log(`当前钻石: ${diamondNum}, 类型: ${typeof diamondNum},`)

        if (result === '0') {

            let loadPage = director.getScene().getChildByPath('Canvas/loadingBg')
            if (loadPage) {
                loadPage.active = false;
            }

            console.log(`Level: ${game012_paymentManager.getInstance().level}支付失败`);

            let payFailPopup = director.getScene().getChildByPath('Canvas/buyFail')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }

        } else if (result === '1') {

            console.log(`Level: ${game012_paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addDiamondValues = this.addDiamondLever[game012_paymentManager.getInstance().level];

            console.log(`Diamond: ${addDiamondValues}`);

            if (addDiamondValues) {

                let newDiamondsNum = parseInt(diamondNum) + addDiamondValues;
                console.log(`增加后的钻石数量: ${newDiamondsNum}`)

                sys.localStorage.setItem("game012-goldNum", newDiamondsNum);

                let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
                if (loadPage) {
                    loadPage.active = false;
                }

                director.loadScene('buyGoidCoin', () => {

                    let paySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccess')
                    if (paySuccessPopup) {
                        paySuccessPopup.active = true;
                        this.scheduleOnce(() => {
                            paySuccessPopup.active = false;
                        }, 1)
                    }
                })
            } else {
                console.log(`Level ${game012_paymentManager.getInstance().level} 不存在于 addDiamondLever 中`);
            }
        }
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

    sendLevelMessage(level: string) {
        game012_paymentManager.getInstance().level = level;
        console.log('档位' + game012_paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
        if (loadPage) {
            loadPage.active = true;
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
}





