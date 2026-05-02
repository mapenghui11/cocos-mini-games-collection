import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('backButton')
export class backButton extends Component {
    backEvent() {
        director.loadScene('selectLevel')
    }
}


