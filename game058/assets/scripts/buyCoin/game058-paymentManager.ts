import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

declare global {
    interface Window {
        wancheng: (result) => void;
    }
}

window.wancheng = (result) => {
    console.log(`result: ${result}`);

    const paymentManagerInstance = game058_paymentManager.getInstance();
    paymentManagerInstance.handlePaymentResult.call(paymentManagerInstance, result);
};

@ccclass('game058_paymentManager')
export class game058_paymentManager extends Component {
    level: string = '0';

    curPaymentLevel: string = '0.99';

    @property(Label)
    priceLabel: Label = null;

    addStarLever: { [key: string]: number } = {
        "0.99": 10,
        "1.99": 20,
        "2.99": 30,
        "4.99": 50,
        "7.99": 80,
        "8.99": 90,
        "9.99": 100,
        "14.99": 150,
        "19.99": 200,
        "29.99": 300,
        "45.99": 460,
        "49.99": 500,
        "59.99": 600,
        "69.99": 700,
        "74.99": 750,
        "99.99": 1000,
    };

    private static _instance: game058_paymentManager | null = null;

    public static getInstance(): game058_paymentManager {

        if (!game058_paymentManager._instance) {
            game058_paymentManager._instance = new game058_paymentManager();
        }
        return game058_paymentManager._instance;
    }

    private constructor() {
        super();
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${game058_paymentManager.getInstance().level}, result: ${result}`)

        let starNum = sys.localStorage.getItem('game058-coinNum');

        if (starNum === null) {
            starNum = 0;
        }

        if (result === '0') {

            let loadPage = director.getScene().getChildByPath('Canvas/loadingBg')
            if (loadPage) {
                loadPage.active = false;
                this.setAllButtons(true)
            }

            console.log(`Level: ${game058_paymentManager.getInstance().level}支付失败`);

            let payFailPopup = director.getScene().getChildByPath('Canvas/payFail')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }

        } else if (result === '1') {

            console.log(`Level: ${game058_paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addStarValues = this.addStarLever[game058_paymentManager.getInstance().level];

            console.log(`Star: ${addStarValues}`);

            if (addStarValues) {

                let newStarsNum = parseInt(starNum) + addStarValues;
                console.log(`增加后的star数量: ${newStarsNum}`)

                sys.localStorage.setItem("game058-coinNum", newStarsNum);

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
                console.log(`Level ${game058_paymentManager.getInstance().level} 不存在于 addDiamondLever 中`);
            }
        }
    }

    sendLevelMessage(level: string) {
        game058_paymentManager.getInstance().level = level;
        console.log('档位' + game058_paymentManager.getInstance().level + '被点击')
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
        this.selectPayLevel('0.99', 1)
    }

    onPgzfClick2() {
        this.selectPayLevel('1.99', 2)
    }

    onPgzfClick3() {
        this.selectPayLevel('2.99', 3)
    }

    onPgzfClick4() {
        this.selectPayLevel('4.99', 4)
    }

    onPgzfClick5() {
        this.selectPayLevel('7.99', 5)
    }

    onPgzfClick6() {
        this.selectPayLevel('8.99', 6)
    }

    onPgzfClick7() {
        this.selectPayLevel('9.99', 7)
    }

    onPgzfClick8() {
        this.selectPayLevel('14.99', 8)
    }

    onPgzfClick9() {
        this.selectPayLevel('19.99', 9)
    }

    onPgzfClick10() {
        this.selectPayLevel('29.99', 10)
    }

    onPgzfClick11() {
        this.selectPayLevel('45.99', 11)
    }

    onPgzfClick12() {
        this.selectPayLevel('49.99', 12)
    }

    onPgzfClick13() {
        this.selectPayLevel('59.99', 13)
    }

    onPgzfClick14() {
        this.selectPayLevel('69.99', 14)
    }

    onPgzfClick15() {
        this.selectPayLevel('74.99', 15)
    }

    onPgzfClick16() {
        this.selectPayLevel('99.99', 16)
    }

    selectPayLevel(price: string, index: number) {
        this.priceLabel.string = price
        this.curPaymentLevel = price

        let allLevel = director.getScene().getChildByPath(`Canvas/allLevel`)

        for (let i = 1; i < 17; i++) {
            allLevel.getChildByPath(`level${i}/selected`).active = false
        }

        allLevel.getChildByPath(`level${index}/selected`).active = true
    }

    pay() {
        this.sendLevelMessage(this.curPaymentLevel)
    }

    setAllButtons(isAllowOnclick: boolean) {

        for (let i = 1; i < 17; i++) {
            let button = director.getScene().getChildByPath(`Canvas/allLevel/level${i}`)
            button.getComponent(Button).interactable = isAllowOnclick;
        }

        let backButton = director.getScene().getChildByPath(`Canvas/backButton`)
        backButton.getComponent(Button).interactable = isAllowOnclick
    }
}

