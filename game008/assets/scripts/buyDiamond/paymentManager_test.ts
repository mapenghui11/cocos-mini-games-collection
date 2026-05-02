import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('paymentManager_test')
export class paymentManager_test extends Component {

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

    private static _instance: paymentManager_test | null = null;

    public static getInstance(): paymentManager_test {
        console.log('Getting Instance')
        if (!paymentManager_test._instance) {
            console.log('Create new Instance')
            paymentManager_test._instance = new paymentManager_test();
        }
        return paymentManager_test._instance;
    }

    private constructor() {
        super();
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${paymentManager_test.getInstance().level}, result: ${result}`)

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

            console.log(`Level: ${paymentManager_test.getInstance().level}支付失败`);

            let payFailPopup = director.getScene().getChildByPath('Canvas/payFailPopup')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }

        } else if (result === '1') {

            console.log(`Level: ${paymentManager_test.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addDiamondValues = this.addDiamondLever[paymentManager_test.getInstance().level];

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

                    let paySuccessPopup = director.getScene().getChildByPath('Canvas/paySuccessPopup')
                    if (paySuccessPopup) {
                        paySuccessPopup.active = true;
                        this.scheduleOnce(() => {
                            paySuccessPopup.active = false;
                        }, 1)
                    }
                })

            } else {
                console.log(`Level ${paymentManager_test.getInstance().level} 不存在于 addDiamondLever 中`);
            }
        }
    }

    onPgzfClick1() {
        // console.log(`Level: ${mph003_paymentManager.getInstance().level}`)

        let diamondNum = sys.localStorage.getItem('mph003-diamondNum');

        if (diamondNum === null) {
            diamondNum = 0;
        }

        console.log(`当前钻石: ${diamondNum}, 类型: ${typeof diamondNum},`)

        // console.log(`Level: ${mph003_paymentManager.getInstance().level}支付成功`);

        // 获取对应档位的金币钻石数量
        let addDiamondValues = this.addDiamondLever["1"];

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
                console.log('购买成功')
                // let paySuccessPopup = director.getScene().getChildByPath('Canvas/paySuccessPopup')
                // if (paySuccessPopup) {
                //     paySuccessPopup.active = true;
                //     this.scheduleOnce(() => {
                //         paySuccessPopup.active = false;
                //     }, 1)
                // }
            })

        } else {
            console.log(`Level ${paymentManager_test.getInstance().level} 不存在于 addDiamondLever 中`);
        }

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
        paymentManager_test.getInstance().level = level;
        console.log('档位' + paymentManager_test.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadingBg');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let backButton = director.getScene().getChildByPath('Canvas/backButton')

            if (levelA && levelB && backButton) {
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


