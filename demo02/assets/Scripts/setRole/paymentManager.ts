import { _decorator, Component, director, loader, log, native, Node, sys } from 'cc';
const { ccclass, property } = _decorator;


@ccclass('paymentManager')
export class paymentManager extends Component {

    @property(Node)
    paymentSuccessPopup: Node | null = null; 

    @property(Node)
    paymentFailPopup: Node | null = null; 

    onLoad() {
        // 接收原生层发送过来的消息
        native.bridge.onNative = (arg0: string, arg1: string) => {
            if (arg0 === 'success') {

                console.log('支付成功');
                let goldCoinsNum = sys.localStorage.getItem('goldCoinsNum');

                if (arg1 === "6") {

                    console.log('增加2w金币');

                    let newGoldCoins = parseInt(goldCoinsNum) + 20000;

                    sys.localStorage.setItem("goldCoinsNum", newGoldCoins);

                    this.paymentSuccessPopup.active = true;
                    this.scheduleOnce(this.paymentSuccessPopup, 1);

                    console.log('刷新场景');

                    director.loadScene('setRole');

                } else if (arg1 === "10") {

                    console.log('增加4w金币');

                    let newGoldCoins = parseInt(goldCoinsNum) + 40000;

                    sys.localStorage.setItem("goldCoinsNum", newGoldCoins);

                    this.paymentSuccessPopup.active = true;
                    this.scheduleOnce(this.paymentSuccessPopup, 1);

                    console.log('刷新场景');

                    director.loadScene('setRole');
                }

            } else if (arg0 === 'fail') {
                console.log(console.log('支付失败'));

                this.paymentFailPopup.active = true;
                this.scheduleOnce(this.paymentFailPopup, 1);

            } else {
                console.log(console.log('支付失败2'));

                this.paymentFailPopup.active = true;
                this.scheduleOnce(this.paymentFailPopup, 1);
            }
        };
    }

    onPaymentClick() {

        const paymentInfo = {
            productID: '123',
            quantity: 1,
            totalPrice: 6,
            currency: 'USD'
        };

        let paymentInfoStr = JSON.stringify(paymentInfo);

        console.log('支付参数:', paymentInfoStr)

        native.bridge.sendToNative('payment', paymentInfoStr);

        console.log('发送支付请求');

    }

    onPaymentClick2() {

        const paymentInfo = {
            productID: '123456',
            quantity: 1,
            totalPrice: 10,
            currency: 'USD'
        };

        let paymentInfoStr = JSON.stringify(paymentInfo);

        console.log('支付参数:', paymentInfoStr)

        native.bridge.sendToNative('payment', paymentInfoStr);

        console.log('发送支付请求');
    }
}


