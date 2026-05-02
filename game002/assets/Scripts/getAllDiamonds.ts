import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('getAllDiamonds')
export class getAllDiamonds extends Component {
    start() {
        let goldCoinsNum = sys.localStorage.getItem('diamondNum');

        console.log('获取到所有钻石' + goldCoinsNum);

        this.node.getComponent(Label).string = goldCoinsNum.toString();
    }

    update(deltaTime: number) {

    }
}


