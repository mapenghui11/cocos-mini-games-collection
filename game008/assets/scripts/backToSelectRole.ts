import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('backToSelectRole')
export class backToSelectRole extends Component {

    backToSelectRole() {
        director.loadScene('chooseRoles')
    }

    playAgain() {
        director.loadScene('fight')
    }
}


