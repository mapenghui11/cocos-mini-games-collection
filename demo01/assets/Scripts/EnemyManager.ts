import { _decorator, Canvas, Component, find, instantiate, macro, Node, Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('EnemyManager')
export class EnemyManager extends Component {

    @property({ type: Prefab })
    public EnemyPrefab: Prefab | null = null;

    start() {
        this.schedule(() => {

            let enemy = instantiate(this.EnemyPrefab);
      
            enemy.setParent(find('Canvas'));
    
            let currentPos = this.node.position;
            enemy.setPosition(Math.random() * 200 - 100, currentPos.y);

        }, 0.3, macro.REPEAT_FOREVER, 0);
    }

    update(deltaTime: number) {

    }


}


