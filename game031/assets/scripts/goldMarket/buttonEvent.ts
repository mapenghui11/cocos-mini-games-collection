import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttoEvent')
export class buttoEvent extends Component {
    startPage() {
        director.loadScene('startPage')
    }
}

