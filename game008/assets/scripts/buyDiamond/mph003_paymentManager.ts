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
    const paymentManagerInstance = mph003_paymentManager.getInstance();
    paymentManagerInstance.handlePaymentResult.call(paymentManagerInstance, result);
};

@ccclass('mph003_paymentManager')
export class mph003_paymentManager extends Component {

    paymentFailPopup: Node = null;

    paymentSuccessPopup: Node = null;

    @property(Label)
    diamondContainerLabel: Label = null;

    level: string = '0';

    addDiamondLever: { [key: string]: number } = {
        "1": 50,
        "2": 105,
        "3": 160,
        "4": 265,
        "5": 370,
        "6": 525,
        "7": 800,
        "8": 1060,
        "9": 1600,
        "10": 2650,
        "11": 5200,
    };

    curDiamond: number = 0;

    // diamondContainer: Node = null;

    onLoad() {
        // 获取当前钻石余额
        this.curDiamond = sys.localStorage.getItem('mph003-diamondNum')

        if (this.curDiamond === null) {
            this.curDiamond = 0
        }

        // 填入玩家的金币余额
        if (this.diamondContainerLabel) {
            this.diamondContainerLabel.string = this.curDiamond.toString()
        }
    }

    private static _instance: mph003_paymentManager | null = null;

    public static getInstance(): mph003_paymentManager {
        console.log('Getting Instance')
        if (!mph003_paymentManager._instance) {
            console.log('Create new Instance')
            mph003_paymentManager._instance = new mph003_paymentManager();
        }
        return mph003_paymentManager._instance;
    }

    private constructor() {
        super();
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${mph003_paymentManager.getInstance().level}, result: ${result}`)

        let diamondNum = sys.localStorage.getItem('mph003-diamondNum');

        if (diamondNum === null) {
            diamondNum = 0;
        }

        console.log(`当前钻石: ${diamondNum}, 类型: ${typeof diamondNum},`)

        if (result === '0') {

            let loadPage = director.getScene().getChildByPath('Canvas/loadingBg')
            if (loadPage) {
                loadPage.active = false;
            }

            console.log(`Level: ${mph003_paymentManager.getInstance().level}支付失败`);

            let payFailPopup = director.getScene().getChildByPath('Canvas/buyFail')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }

        } else if (result === '1') {

            console.log(`Level: ${mph003_paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addDiamondValues = this.addDiamondLever[mph003_paymentManager.getInstance().level];

            console.log(`Diamond: ${addDiamondValues}`);

            if (addDiamondValues) {

                let newDiamondsNum = parseInt(diamondNum) + addDiamondValues;
                console.log(`增加后的钻石数量: ${newDiamondsNum}`)

                sys.localStorage.setItem("mph003-diamondNum", newDiamondsNum);

                let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
                if (loadPage) {
                    loadPage.active = false;
                }

                director.loadScene('buyDiamond', () => {

                    let paySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccess')
                    if (paySuccessPopup) {
                        paySuccessPopup.active = true;
                        this.scheduleOnce(() => {
                            paySuccessPopup.active = false;
                        }, 1)
                    }
                })
            } else {
                console.log(`Level ${mph003_paymentManager.getInstance().level} 不存在于 addDiamondLever 中`);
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
        mph003_paymentManager.getInstance().level = level;
        console.log('档位' + mph003_paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
        if (loadPage) {
            // console.log('aaaa')
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/level7-11')
            let backButton = director.getScene().getChildByPath('Canvas/backButton')

            if (levelA && levelB && backButton) {
                // console.log('bbbb')
                levelA.active = false;
                levelB.active = false;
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


