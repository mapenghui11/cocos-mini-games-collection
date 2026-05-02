import { _decorator, Component, director, find, instantiate, macro, Node, Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('diamondManager')
export class diamondManager extends Component {

    @property(Node)
    walls : Node = null;

    @property({ type: Prefab })
    diamondPrefab: Prefab | null = null;

    start() {
        this.schedule(() => {

            let curWallsPosX = this.walls.position.x
            let curWallsPosY = this.walls.position.y

            let randomX = this.getRandom(curWallsPosX - 1300, curWallsPosX + 1300)
            let randomY = this.getRandom(curWallsPosY, curWallsPosY + 2600)

            // 实例化金币预设体
            let diamond = instantiate(this.diamondPrefab);
            // 设置父节点
            diamond.setParent(find('Canvas'));
            // 随机生成金币的位置
            diamond.setPosition(randomX, randomY);
            // 设置金币的图层位置, 索引为2
            diamond.setSiblingIndex(3);

        }, 1, macro.REPEAT_FOREVER, 0)
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}


