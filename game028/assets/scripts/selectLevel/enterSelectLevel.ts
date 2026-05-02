import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enterSelectLevel')
export class enterSelectLevel extends Component {

    selectLevel1() {
        director.loadScene("selectLevel2")
    }

}

