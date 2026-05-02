import { _decorator, Button, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

declare global {
    interface Window {
        wancheng: (result) => void;
    }
}

window.wancheng = (result) => {
    console.log(`result: ${result}`);

    // 将返回结果传递到类中的方法进行处理
    const paymentManagerInstance = game020_paymentManager.getInstance();
    paymentManagerInstance.handlePaymentResult.call(paymentManagerInstance, result);
};

@ccclass('game020_paymentManager')
export class game020_paymentManager extends Component {

    level: string = '0';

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

    private static _instance: game020_paymentManager | null = null;

    public static getInstance(): game020_paymentManager {

        if (!game020_paymentManager._instance) {
            game020_paymentManager._instance = new game020_paymentManager();
        }
        return game020_paymentManager._instance;
    }

    private constructor() {
        super();
    }

    onLoad() {
        // for (let i = 1; i < 12; i++) {
        //     let path = `Canvas/allLevels/purchaseLevel${i}`
        //     let targetButton = director.getScene().getChildByPath(path)
        //     targetButton.getComponent(Button).interactable = true;
        //     console.log(targetButton)
        // }
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${game020_paymentManager.getInstance().level}, result: ${result}`)

        let starNum = sys.localStorage.getItem('game020-starNumber');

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

            console.log(`Level: ${game020_paymentManager.getInstance().level}支付失败`);

            let payFailPopup = director.getScene().getChildByPath('Canvas/payFail')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }

        } else if (result === '1') {

            console.log(`Level: ${game020_paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addStarValues = this.addStarLever[game020_paymentManager.getInstance().level];

            console.log(`Star: ${addStarValues}`);

            if (addStarValues) {

                let newStarsNum = parseInt(starNum) + addStarValues;
                console.log(`增加后的star数量: ${newStarsNum}`)

                sys.localStorage.setItem("game020-starNumber", newStarsNum);

                let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
                if (loadPage) {
                    loadPage.active = false;
                    this.setAllButtons(true)
                }

                director.loadScene('starMarket', () => {

                    let paySuccessPopup = director.getScene().getChildByPath('Canvas/paySuccess')
                    if (paySuccessPopup) {
                        paySuccessPopup.active = true;
                        this.scheduleOnce(() => {
                            paySuccessPopup.active = false;
                        }, 1)
                    }
                })
            } else {
                console.log(`Level ${game020_paymentManager.getInstance().level} 不存在于 addDiamondLever 中`);
            }
        }
    }

    sendLevelMessage(level: string) {
        game020_paymentManager.getInstance().level = level;
        console.log('档位' + game020_paymentManager.getInstance().level + '被点击')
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

    setAllButtons(state: boolean) {
        for (let i = 1; i < 12; i++) {
            let targetButton = director.getScene().getChildByPath(`Canvas/allLevels/purchaseLevel${i}`)
            targetButton.getComponent(Button).interactable = state;
        }
    }
}


