import { _decorator, Button, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('startGame')
export class startGame extends Component {

    @property(Node)
    allMaps: Node = null;

    startGame() {

        if (this.allMaps.position.x === 0) {
            director.loadScene('fight')
        } else if (this.allMaps.position.x === -1242) {
            director.loadScene('fight2')
        } else if (this.allMaps.position.x === -2484) {
            director.loadScene('fight3')
        } else if (this.allMaps.position.x === -3726) {
            director.loadScene('fight4')
        }
    }
}


