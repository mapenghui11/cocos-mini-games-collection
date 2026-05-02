import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

declare global {
    interface Window {
        // 类型声明，用于告诉编译器 window.wancheng 是一个函数，该函数接受一个参数 result
        wancheng: (result) => void;
    }
}

window.wancheng = (result) => {
    console.log(`result: ${result}`);

    // 将返回结果传递到类中的方法进行处理
    const paymentManagerInstance = paymentManager.getInstance();
    paymentManagerInstance.handlePaymentResult.call(paymentManagerInstance, result);
};

@ccclass('paymentManager')
export class paymentManager extends Component {
    
    @property(Node)
    paymentSuccessPopup: Node | null = null;

    @property(Node)
    paymentFailPopup: Node | null = null;

    @property(Label)
    diamondContainerLabel: Label | null = null;

    level: string = '0';

    addDiamondLever: { [key: string]: number } = {
        "1": 50,
        "2": 100,
        "3": 110,
        "4": 210,
        "5": 300,
        "6": 450,
        "7": 680,
        "8": 750,
        "9": 900,
        "10": 1280,
        "11": 1980,
        "12": 3280,
        "13": 3280,
        "14": 4280,
        "15": 5000,
        "16": 6480,
    };

    // 当前的金币和钻石余额
    curGoldNum: number = 0;
    curDiamond: number = 0;

    // 显示金币和钻石的容器
    goldContainer: Node = null;
    diamondContainer: Node = null;

    onLoad() {
        // 获取当前金币和钻石余额
        this.curGoldNum = sys.localStorage.getItem('mph002_goldNumber')
        this.curDiamond = sys.localStorage.getItem('mph002_diamondNumber')

        if (this.curGoldNum === null) {
            this.curGoldNum = 0
        }
        if (this.curDiamond === null) {
            this.curDiamond = 0
        }

        // 获取金币和钻石容器组件
        this.goldContainer = director.getScene().getChildByPath('Canvas/goldContainer/Label')
        this.diamondContainer = director.getScene().getChildByPath('Canvas/diamondContainer/Label')

        // 填入玩家的金币余额
        if (this.goldContainer && this.diamondContainer) {
            this.goldContainer.getComponent(Label).string = this.curGoldNum.toString()
            this.diamondContainer.getComponent(Label).string = this.curDiamond.toString()
        }
    }

    // _instance用于保存 paymentManager 类的唯一实例， 初始值为null
    private static _instance: paymentManager | null = null;

    // 静态方法，用于获取 paymentManager 的实例。
    public static getInstance(): paymentManager {
        console.log('Getting Instance')
        // 检查 _instance 是否为 null
        if (!paymentManager._instance) {
            console.log('Create new Instance')
            // 如果为空， 说明还未创建实例，通过 new paymentManager() 创建一个新的实例
            paymentManager._instance = new paymentManager();
        }
        // 不为 null，则说明已经有实例存在，直接返回该实例。
        return paymentManager._instance;
    }

    // 私有构造函数。它防止了通过 new 关键字在类外部创建 paymentManager 的实例。只有在类内部可以调用这个构造函数，
    private constructor() {
        super();
    }

    hidePayFailPopup() {
        this.paymentFailPopup.active = false;
    }

    hidePaySuccessPopup() {
        if (this.paymentSuccessPopup) {
            this.paymentSuccessPopup.active = false;
        }
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${paymentManager.getInstance().level}, result: ${result}`)
        // 获取用户的金币和钻石余额
        let diamondNum = sys.localStorage.getItem('mph002_diamondNumber');

        if (diamondNum === null) {
            diamondNum = 0;
        }

        console.log(`当前钻石: ${diamondNum}, 类型: ${typeof diamondNum},`)

        if (result === '0') {

            let loadPage = director.getScene().getChildByPath('Canvas/loadPage')
            if (loadPage) {
                loadPage.active = false;
            }

            console.log(`Level: ${paymentManager.getInstance().level}支付失败`);

            director.loadScene('buyDiamond', () => {
                if (this.paymentFailPopup) {
                    this.paymentFailPopup.active = true;
                    this.scheduleOnce(this.hidePayFailPopup, 1);
                } else {
                    let payFailPopup = director.getScene().getChildByPath('Canvas/payFailPopup')
                    if (payFailPopup) {
                        payFailPopup.active = true;
                        this.scheduleOnce(() => {
                            payFailPopup.active = false;
                        }, 1)
                    }
                }
            })

        } else if (result === '1') {

            console.log(`Level: ${paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let addDiamondValues = this.addDiamondLever[paymentManager.getInstance().level];

            console.log(`Diamond: ${addDiamondValues}`);

            if (addDiamondValues) {

                let newDiamondsNum = parseInt(diamondNum) + addDiamondValues;
                console.log(`增加后的钻石数量: ${newDiamondsNum}`)

                sys.localStorage.setItem("mph002_diamondNumber", newDiamondsNum);

                // 关闭加载页面
                let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
                if (loadPage) {
                    console.log('關閉加載頁面')
                    loadPage.active = false;
                }

                director.loadScene('buyDiamond', () => {
                    if (this.paymentSuccessPopup) {
                        this.paymentSuccessPopup.active = true;
                        this.scheduleOnce(this.hidePaySuccessPopup, 1);
                    } else {
                        let paySuccessPopup = director.getScene().getChildByPath('Canvas/paySuccessPopup')
                        if (paySuccessPopup) {
                            paySuccessPopup.active = true;
                            this.scheduleOnce(() => {
                                paySuccessPopup.active = false;
                            }, 1)
                        }
                    }
                })

            } else {
                console.log(`Level ${paymentManager.getInstance().level} 不存在于 addDiamondLever 中`);
            }
        }
    }


    onPgzfClick1() {
        paymentManager.getInstance().level = '1';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')

            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('1');
            }
        } catch (error) {
            console.log('未响应');
            console.log(error)
        }
    }

    onPgzfClick2() {
        paymentManager.getInstance().level = '2';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('2');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick3() {
        paymentManager.getInstance().level = '3';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('3');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick4() {
        paymentManager.getInstance().level = '4';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('4');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick5() {
        paymentManager.getInstance().level = '5';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('5');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick6() {
        paymentManager.getInstance().level = '6';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')

            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('1');
            }
        } catch (error) {
            console.log('未响应');
            console.log(error)
        }
    }

    onPgzfClick7() {
        paymentManager.getInstance().level = '7';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('2');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick8() {
        paymentManager.getInstance().level = '8';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('3');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick9() {
        paymentManager.getInstance().level = '9';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('4');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick10() {
        paymentManager.getInstance().level = '10';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('5');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick11() {
        paymentManager.getInstance().level = '11';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('4');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick12() {
        paymentManager.getInstance().level = '12';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('5');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick13() {
        paymentManager.getInstance().level = '13';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')

            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('1');
            }
        } catch (error) {
            console.log('未响应');
            console.log(error)
        }
    }

    onPgzfClick14() {
        paymentManager.getInstance().level = '14';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('2');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick15() {
        paymentManager.getInstance().level = '15';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('3');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick16() {
        paymentManager.getInstance().level = '16';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
            let levelA = director.getScene().getChildByPath('Canvas/Level1-6')
            let levelB = director.getScene().getChildByPath('Canvas/Level7-11')
            let levelC = director.getScene().getChildByPath('Canvas/Level12-16')
            let backButton = director.getScene().getChildByPath('Canvas/backToMarket')
            // console.log(levelA, levelB, backButton)
            if (levelA && levelB && levelC && backButton) {
                levelA.active = false;
                levelB.active = false;
                levelC.active = false;
                backButton.active = false;
            }
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('4');
            }
        } catch (error) {
            console.log(error)
        }
    }

}


