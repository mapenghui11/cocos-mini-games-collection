import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('setIntro')
export class setIntro extends Component {

    showPopup() {
        let introPopup = director.getScene().getChildByPath('Canvas/introPopup')
        introPopup.active = true;
    }

    closePopup() {
        let introPopup = director.getScene().getChildByPath('Canvas/introPopup')
        introPopup.active = false;
    }

    update(deltaTime: number) {
        
    }
}


