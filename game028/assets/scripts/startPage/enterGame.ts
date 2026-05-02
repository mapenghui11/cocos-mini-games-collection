import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enterGame')
export class enterGame extends Component {
    enterGame() {
        director.loadScene("selectLevel")
    }
}

