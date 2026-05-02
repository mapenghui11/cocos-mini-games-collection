import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

declare global {
    interface Window {
        wancheng: (result) => void;
    }
}

window.wancheng = (result) => {
    console.log(`result: ${result}`);

    const paymentManagerInstance = mph004_paymentManager.getInstance();
    paymentManagerInstance.handlePaymentResult.call(paymentManagerInstance, result);
};

@ccclass('mph004_paymentManager')
export class mph004_paymentManager extends Component {
    paymentFailPopup: Node = null;

    paymentSuccessPopup: Node = null;

    // @property(Label)
    // diamondContainerLabel: Label = null;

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

    // curDiamond: number = 0;

    onLoad() {
        // 获取当前钻石余额
        // this.curDiamond = sys.localStorage.getItem('mph004-keyNum')

        // if (this.curDiamond === null) {
        //     this.curDiamond = 0
        // }

        // // 填入玩家的金币余额
        // if (this.diamondContainerLabel) {
        //     this.diamondContainerLabel.string = this.curDiamond.toString()
        // }
    }

    private static _instance: mph004_paymentManager | null = null;

    public static getInstance(): mph004_paymentManager {
        console.log('Getting Instance')
        if (!mph004_paymentManager._instance) {
            console.log('Create new Instance')
            mph004_paymentManager._instance = new mph004_paymentManager();
        }
        return mph004_paymentManager._instance;
    }

    private constructor() {
        super();
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${mph004_paymentManager.getInstance().level}, result: ${result}`)

        let diamondNum = sys.localStorage.getItem('mph004-keyNum');

        if (diamondNum === null) {
            diamondNum = 0;
        }

        console.log(`当前钻石: ${diamondNum}, 类型: ${typeof diamondNum},`)

        if (result === '0') {

            let loadPage = director.getScene().getChildByPath('Canvas/loadingBg')
            if (loadPage) {
                loadPage.active = false;
            }

            console.log(`Level: ${mph004_paymentManager.getInstance().level}支付失败`);

            let payFailPopup = director.getScene().getChildByPath('Canvas/buyFail')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }

        } else if (result === '1') {

            console.log(`Level: ${mph004_paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addDiamondValues = this.addDiamondLever[mph004_paymentManager.getInstance().level];

            console.log(`Diamond: ${addDiamondValues}`);

            if (addDiamondValues) {

                let newDiamondsNum = parseInt(diamondNum) + addDiamondValues;
                console.log(`增加后的钻石数量: ${newDiamondsNum}`)

                sys.localStorage.setItem("mph004-keyNum", newDiamondsNum);

                let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
                if (loadPage) {
                    loadPage.active = false;
                }

                director.loadScene('buyKey', () => {

                    let paySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccess')
                    if (paySuccessPopup) {
                        paySuccessPopup.active = true;
                        this.scheduleOnce(() => {
                            paySuccessPopup.active = false;
                        }, 1)
                    }
                })
            } else {
                console.log(`Level ${mph004_paymentManager.getInstance().level} 不存在于 addDiamondLever 中`);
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
        mph004_paymentManager.getInstance().level = level;
        console.log('档位' + mph004_paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/allLevels')
            let backButton = director.getScene().getChildByPath('Canvas/backButton')

            if (levelA && backButton) {
                levelA.active = false;
                backButton.active = false;
            }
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


