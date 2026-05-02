import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    startButton() {

        let curSchedule = sys.localStorage.getItem('game048-curSchedule')

        if (curSchedule > 0) {
            director.loadScene(`game${curSchedule}`)
        } else {
            director.loadScene('game1')
        }
        
    }

    marketButton() {
        director.loadScene('market')
    }
}

