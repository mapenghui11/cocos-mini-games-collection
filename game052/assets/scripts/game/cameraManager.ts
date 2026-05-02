import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('cameraManager')
export class cameraManager extends Component {

    role: Node = null;

    start() {
        this.role = director.getScene().getChildByPath('Canvas/role')
    }

    update(deltaTime: number) {
        let rolePos = this.role.position
        this.node.setPosition(rolePos.x + 12, rolePos.y + 30)
    }
}

