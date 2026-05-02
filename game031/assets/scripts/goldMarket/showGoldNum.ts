import { _decorator, Component, director, Director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showGoldNum')
export class showGoldNum extends Component {
    start() {
        let goldNum = sys.localStorage.getItem('game031-goldNum')

        if (goldNum === null) {
            sys.localStorage.setItem('game031-goldNum', '0')
            goldNum = sys.localStorage.getItem('game031-goldNum')
        }

        let goldNumLabel = director.getScene().getChildByPath('Canvas/goldContainer/Label')
        goldNumLabel.getComponent(Label).string = `${parseInt(goldNum)}`
    }
}

