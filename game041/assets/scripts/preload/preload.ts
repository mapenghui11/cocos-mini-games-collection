import { _decorator, assetManager, clamp01, Component, director, Label, Node, ProgressBar, resources, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('preload')
export class preload extends Component {
    sceneLoadedNum: number = 0;

    @property(Label)
    loadLabel: Label = null;

    protected onLoad(): void {

        // 获取已加载的分包
        let resourceBundle = assetManager.bundles.get("resources");
        resourceBundle = assetManager.getBundle("resources");
        resourceBundle = assetManager.resources;

        // 获取某个指定文件夹下的所有资源信息
        const resourcePaths = resourceBundle.getDirWithPath("./");
        const maxLen = resourcePaths.length;

        let loadCount = 0;
        for (let i = 0; i < maxLen; ++i) {
            const path = resourcePaths[i].path;
            resources.preload(path,
                (completedCount: number, totalCount: number, item) => {
                },
                (err: Error | null, data: any) => {
                    if (err) {
                        return console.error("preload failed: " + err.message);
                    }

                    // 加载进度改变
                    loadCount++;
                    let progress = clamp01(loadCount / maxLen)
                    this.loadLabel.string = `${Math.floor(progress * 100)} %`

                    if (loadCount >= maxLen) {
                        setTimeout(() => {
                            // 切换场景，进入主页面
                            director.loadScene("mainPage");
                        }, 1000);
                    }
                }
            );
        }
        sys.localStorage.setItem("game041-curLevel", 3)
        sys.localStorage.setItem("game041-curRole", 1)
    }
}


