import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('backToMain')
export class backToMain extends Component {

    backToMain() {
        director.loadScene('mainMenu')
    }

}


