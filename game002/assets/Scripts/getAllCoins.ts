import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('getAllCoins')
export class getAllCoins extends Component {
    start() {
        let goldCoinsNum = sys.localStorage.getItem('goldCoinsNum');

        this.node.getComponent(Label).string = goldCoinsNum.toString();
    }

    update(deltaTime: number) {
        
    }
}


