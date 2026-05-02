import { _decorator, Component, director, loader, log, native, Node, sys } from 'cc';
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

    level: string = '0';

    addDiamondLever: { [key: string]: Array<number> } = {
        "1": [0, 50],
        "2": [0, 100],
        "3": [0, 150],
        "4": [0, 250],
        "5": [0, 350],
        "6": [500, 500],
        "7": [1000, 780],
        "8": [2000, 1100],
        "9": [4000, 1600],
        "10": [10000, 3000],
        "11": [30000, 8000],
    };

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
        let paySuccessPopup = director.getScene().getChildByPath('Canvas/paySuccessPopup')
        if (paySuccessPopup) {
            paySuccessPopup.active = false;
        }
    }

    handlePaymentResult(result: string) {
        console.log(`Level: ${paymentManager.getInstance().level}, result: ${result}`)
        // 获取用户的金币和钻石余额
        let goldCoinsNum = sys.localStorage.getItem('goldCoinsNum');
        let diamondNum = sys.localStorage.getItem('diamondNum');

        if (goldCoinsNum === null) {
            goldCoinsNum = 0;
        } 
        if (diamondNum === null) {
            diamondNum = 0;
        }

        console.log(`当前金币: ${goldCoinsNum}, 类型: ${typeof goldCoinsNum}, 当前钻石: ${diamondNum}, 类型: ${typeof diamondNum},`)

        if (result === '0') {

            let loadPage = director.getScene().getChildByPath('Canvas/loadPage')
            if (loadPage) {
                loadPage.active = false;
            }

            console.log(`Level: ${paymentManager.getInstance().level}支付失败`);
            // 显示支付失败的弹窗
            this.paymentFailPopup.active = true;
            this.scheduleOnce(this.hidePayFailPopup, 1);

        } else if (result === '1') {

            console.log(`Level: ${paymentManager.getInstance().level}支付成功`);

            // 获取对应档位的金币钻石数量
            let diamondValues = this.addDiamondLever[paymentManager.getInstance().level];

            if (diamondValues) {

                let addCoinsNum = diamondValues[0];
                let addDiamondNum = diamondValues[1];

                console.log(`Coins: ${addCoinsNum}, Diamonds: ${addDiamondNum}`);

                let newGoldCoins = parseInt(goldCoinsNum) + addCoinsNum;
                let newDiamondsNum = parseInt(diamondNum) + addDiamondNum;
                console.log(`增加后的金币数量: ${newGoldCoins}`)
                console.log(`增加后的钻石数量: ${newDiamondsNum}`)

                sys.localStorage.setItem("goldCoinsNum", newGoldCoins);
                sys.localStorage.setItem("diamondNum", newDiamondsNum);

                // 关闭加载页面
                let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
                loadPage.active = false;

                director.loadScene('diamondMarket', () => {

                    let paySuccessPopup = director.getScene().getChildByPath('Canvas/paySuccessPopup')
                    if (paySuccessPopup) {
                        paySuccessPopup.active = true;
                        this.scheduleOnce(this.hidePaySuccessPopup, 1);
                    }
                });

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
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('6');
            }
        } catch (error) {
            console.log(error)
        }
    }

    onPgzfClick7() {
        paymentManager.getInstance().level = '7';
        console.log('档位' + paymentManager.getInstance().level + '被点击')
        let loadPage = director.getScene().getChildByPath('Canvas/loadPage');
        if (loadPage) {
            loadPage.active = true;
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('7');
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
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('8');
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
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('9');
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
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('10');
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
        }
        try {
            if (window["webkit"] && window["webkit"].messageHandlers) {
                window["webkit"].messageHandlers['pingguofu'].postMessage('11');
            }
        } catch (error) {
            console.log(error)
        }
    }
}


