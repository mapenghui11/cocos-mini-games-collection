import { _decorator, Component, Label, macro, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('getScore')
export class getScore extends Component {

    start() {

        let highScore = sys.localStorage.getItem("highScore");
        // let goldCoinsNum = sys.localStorage.getItem('goldCoinsNum');

        this.node.getComponent(Label).string = highScore.toString();
    }

    update(deltaTime: number) {
    }
}


