import { _decorator, BatchedSkinningModelComponent, Component, director, find, instantiate, Label, macro, Node, Prefab, Vec3 } from 'cc';
import { enemyController } from './enemyController';
const { ccclass, property } = _decorator;

@ccclass('enemyManager')
export class enemyManager extends Component {

    enemyNumber: number = 0;

    enemyHurtPoint: number = 5;

    @property(Node)
    walls: Node = null;

    @property(Node)
    role: Node = null;

    @property(Prefab)
    enemyPrefab: Prefab = null;

    // @property(Label)
    // killEnemyNumLabel: Label = null;

    // 存放所有预制体节点的数组
    allEnemyNodes = {}

    // 开始射击的最大距离
    isMinDistance: number = 300

    // 距离玩家最近的enemy的索引
    targetEnemyIndex: number = 0;

    start() {
        this.schedule(() => {

            let curWallsPosX = this.walls.position.x
            let curWallsPosY = this.walls.position.y

            let randomX = this.getRandom(curWallsPosX - 1300, curWallsPosX + 1300)
            let randomY = this.getRandom(curWallsPosY, curWallsPosY + 2600)

            let enemy = instantiate(this.enemyPrefab);

            if (randomX < 0) {
                enemy.setScale(-enemy.scale.x, enemy.scale.y)
            }

            enemy.setParent(find('Canvas'));
            enemy.setPosition(randomX, randomY);
            enemy.setSiblingIndex(5);
            enemy.getComponent(enemyController).enemyHurtPoint = this.enemyHurtPoint

            this.enemyNumber++
            director.emit('enemyIndex', this.enemyNumber)

        }, 0.5, macro.REPEAT_FOREVER, 0)

        // 更新敌人的位置
        director.on('updateEnemyPos', (targetIndex: number, targetPos: Vec3) => {
            this.allEnemyNodes[targetIndex.toString()] = targetPos;
            let keys: string[] = Object.keys(this.allEnemyNodes);

            if (keys && this.role) {
                let rolePos = this.role.position
                if (rolePos) {
                    for (let i of keys) {
                        this.targetEnemyIndex = parseInt(i)
                        let enemyPos: Vec3 = this.allEnemyNodes[i.toString()];
                        let distance = Vec3.distance(enemyPos, rolePos)
                        if (distance < this.isMinDistance) {
                            this.isMinDistance = distance;
                            this.targetEnemyIndex = parseInt(i)
                        }
                    }
                    if (this.isMinDistance < 300) {
                        director.emit('targetEnemyIndex', this.targetEnemyIndex, this.allEnemyNodes)
                    }
                }
            }
        }, this);

        director.on('deleteEnemyPrefab', (enemyIndex: number) => {
            delete this.allEnemyNodes[enemyIndex.toString()]
        }, this)
    }

    // 计算两个数范围之间的随机数
    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}


