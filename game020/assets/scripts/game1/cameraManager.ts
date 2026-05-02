import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('cameraManager')
export class cameraManager extends Component {

    @property(Node)
    hero: Node = null;

    update(deltaTime: number) {
        let heroPos = this.hero.position
        this.node.setPosition(heroPos.x, heroPos.y)
    }
}

