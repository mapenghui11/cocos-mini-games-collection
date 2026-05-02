import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('cameraManager')
export class cameraManager extends Component {

    @property(Node)
    role: Node = null;

    start() {

    }

    update(deltaTime: number) {
        let rolePos = this.role.position
        this.node.setPosition(rolePos.x + 12, rolePos.y + 30)
    }
}

