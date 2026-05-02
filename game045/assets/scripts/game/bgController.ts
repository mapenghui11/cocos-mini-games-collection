import { _decorator, BoxCollider2D, Component, director, ERigidBody2DType, find, instantiate, Label, Node, PhysicsSystem2D, Prefab, RigidBody, RigidBody2D, sys, UITransform, Vec2 } from 'cc';
import { GlobalManager } from '../GlobalManager';
const { ccclass, property } = _decorator;

@ccclass('bgController')
export class bgController extends Component {

    // 地图移动的速度
    speed: number = 400

    curScore: number = 0

    // 单张地图生成的障碍物数量
    obstacleNum: number = 4

    // 障碍物位置的随机偏移量
    offset: number = 20

    @property(Label)
    highestScoreLabel: Label = null;

    @property(Label)
    curScoreLabel: Label = null;

    @property(Prefab)
    obstacle: Prefab = null;

    @property(Prefab)
    star: Prefab = null;

    obsPosYArray: Array<number> = [750, 1050, 1350, 1650]

    onLoad() {
        let curRole = sys.localStorage.getItem('game045-curRole')
        for (let i = 1; i<10; i++) {
            if (i === parseInt(curRole)) {
                director.getScene().getChildByPath(`Canvas/allRole/role${i}`).active = true
            }
        }
    }

    start() {
        this.createObstacle()

        let highestScore = sys.localStorage.getItem('game045-highestScore')
        this.highestScoreLabel.string = `最高分：${highestScore}`

        this.schedule(() => {
            if (GlobalManager.getInstance().isMapMove) {
                let star = instantiate(this.star)
                star.setParent(find('Canvas'))
                let randomX = this.getRandom(-230, 230)
                let randomY = this.getRandom(650, 1250)
                star.setPosition(randomX, randomY)
                star.setSiblingIndex(2)

                this.speed += 5
            }
        }, 1)
    }

    createObstacle() {
        for (let i = 0; i < this.obstacleNum; i++) {
            let obstacle = instantiate(this.obstacle)
            obstacle.setParent(find('Canvas'))
            // 随机障碍物方向
            let obsDirection = this.getRandom(1, 2)
            // 根据方向设置锚点位置
            obstacle.getComponent(UITransform).anchorX = obsDirection === 1 ? 0 : 1

            let obsPosX = obsDirection === 1 ? -320 : 320
            obstacle.setPosition(obsPosX, this.obsPosYArray[i] + this.getRandom(-this.offset, this.offset))
            // 根据方向设置碰撞体的偏移量
            let boxCollider = obstacle.getComponent(BoxCollider2D);
            boxCollider.offset.x = obsDirection === 1 ? 250 : -250

            obstacle.setScale(this.getRandom(5, 10) / 10, 1)
            obstacle.setSiblingIndex(2)
        }
    }

    update(deltaTime: number) {
        if (GlobalManager.getInstance().isMapMove) {
            for (let bg of this.node.children) {
                let currentPos = bg.position;
                bg.setPosition(currentPos.x, currentPos.y - this.speed * deltaTime);
                if (currentPos.y < -1168) {
                    bg.setPosition(currentPos.x, currentPos.y + 1195 * 2)
                    this.createObstacle()
                }
            }
        }
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

