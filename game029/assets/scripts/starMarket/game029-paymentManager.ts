import { _decorator, Button, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

declare global {
    interface Window {
        wancheng: (result) => void;
    }
}

window.wancheng = (result) => {
    console.log(`result: ${result}`);

    const paymentManagerInstance = game029_paymentManager.getInstance();
    paymentManagerInstance.handlePaymentResult.call(paymentManagerInstance, result);
};

@ccclass('game029_paymentManager')
export class game029_paymentManager extends Component {
    level: string = '0';

    @property(Node)
    allLevelButton: Node = null;

    @property(Button)
    backButton: Button = null;

    addStarLever: { [key: string]: number } = {
        "1": 50,
        "2": 100,
        "3": 150,
        "4": 250,
        "5": 350,
        "6": 500,
        "7": 750,
        "8": 1000,
        "9": 1500,
        "10": 2500,
        "11": 5000,
    };

    private static _instance: game029_paymentManager | null = null;

    public static getInstance(): game029_paymentManager {

        if (!game029_paymentManager._instance) {
            game029_paymentManager._instance = new game029_paymentManager();
        }
        return game029_paymentManager._instance;
    }

    private constructor() {
        super();
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${game029_paymentManager.getInstance().level}, result: ${result}`)

        let starNum = sys.localStorage.getItem('game029-starNum');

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

            console.log(`Level: ${game029_paymentManager.getInstance().level}支付失败`);

            let payFailPopup = director.getScene().getChildByPath('Canvas/payFail')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }

        } else if (result === '1') {

            console.log(`Level: ${game029_paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addStarValues = this.addStarLever[game029_paymentManager.getInstance().level];

            console.log(`Star: ${addStarValues}`);

            if (addStarValues) {

                let newStarsNum = parseInt(starNum) + addStarValues;
                console.log(`增加后的star数量: ${newStarsNum}`)

                sys.localStorage.setItem("game029-starNum", newStarsNum);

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
                console.log(`Level ${game029_paymentManager.getInstance().level} 不存在于 addDiamondLever 中`);
            }
        }
    }

    sendLevelMessage(level: string) {
        game029_paymentManager.getInstance().level = level;
        console.log('档位' + game029_paymentManager.getInstance().level + '被点击')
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

    setAllButtons(isAllowOnclick:boolean) {
        
        // let buttons = this.allLevelButton.getComponentsInChildren(Button);

        // buttons.forEach(button => {
        //     button.interactable = isAllowOnclick;
        // });

        for (let i = 1; i < 12; i++) {
            let level = director.getScene().getChildByPath(`Canvas/allLevel/level${i}`)
            level.getComponent(Button).interactable = isAllowOnclick
        }

        let backButton = director.getScene().getChildByPath(`Canvas/backButton`)
        console.log(backButton)
        backButton.getComponent(Button).interactable = isAllowOnclick
    }
}


