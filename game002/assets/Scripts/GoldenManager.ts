import { _decorator, Component, director, find, instantiate, macro, Node, Prefab } from 'cc';
import { modeController } from './modeController';
import { GoldenController } from './GoldenController';
const { ccclass, property } = _decorator;

@ccclass('GoldenManager')
export class GoldenManager extends Component {

    isBirdDie: boolean = false;

    isStartGame: boolean = false;

    speed: number = 200;

    createGoldSpeed: number = 1;

    @property({ type: Prefab })
    public goldenPrefab: Prefab | null = null;

    onLoad() {
        // 监听改变金币速度事件
        director.on('setGoldenSpeed', this.setGoldenSpeed, this);
    }

    setGoldenSpeed(speed: number, createSpeed: number) {
        this.speed = speed;
        this.createGoldSpeed = createSpeed;
        console.log(this.createGoldSpeed);
    }

    start() {
        // 监听是否开始游戏, 以及小鸟是否死亡
        director.on('bird_die', this.onBirdDie, this);
        director.on('start_game', this.onStartGame, this);

        // 设置一个定时器, 每隔1秒钟检查游戏是否开始, 以及小鸟是否死亡
        this.schedule(() => {
            if (this.isStartGame && !this.isBirdDie) {
                // 实例化金币预设体
                let golden = instantiate(this.goldenPrefab);
                // 设置父节点
                golden.setParent(find('Canvas'));
                // 随机生成金币的位置
                golden.setPosition(Math.random() * 170 + 60, Math.random() * 240 - 80);
                // 设置金币的图层位置, 索引为2
                golden.setSiblingIndex(3);
                // 修改金币的移动速度
                golden.getComponent(GoldenController).speed = this.speed;
    
                // 发送事件让金币移动
                director.emit('golden_move');

                // director.on('setGoldenSpeed', this.setGoldenSpeed, this);
            } else {
                // 如果游戏没有开始或者小鸟以及死亡, 则直接返回不生成金币
                return;
            }
        }, this.createGoldSpeed, macro.REPEAT_FOREVER, 0)
    }

    onBirdDie() {
        this.isBirdDie = true;
    }

    onStartGame() {
        this.isStartGame = true;
    }

    update(deltaTime: number) {
    }
}


