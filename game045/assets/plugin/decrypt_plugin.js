const ENCRYPT_SIGN = "testsign";
const ENCRYPT_KEY = "vXj0TTiFuUXFiLGI";

const imgTypes = {
    "png": "image/png",
    "jpg": "image/jpg",
    "jpeg": "image/jpeg",
}
const downloadArrayBuffer = (url, options, onComplete) => {
    options.xhrResponseType = 'arraybuffer';
    downloadFile(url, options, options.onFileProgress, onComplete);
};
function parseParameters(options, onProgress, onComplete) {
    if (onComplete === undefined) {
        var isCallback = typeof options === 'function';
        if (onProgress) {
            onComplete = onProgress;
            if (!isCallback) {
                onProgress = null;
            }
        }
        else if (onProgress === undefined && isCallback) {
            onComplete = options;
            options = null;
            onProgress = null;
        }
        if (onProgress !== undefined && isCallback) {
            onProgress = options;
            options = null;
        }
    }
    options = options || Object.create(null);
    return { options, onProgress, onComplete };
}
const downloadFile = (url, options, onProgress, onComplete) => {
    const xhr = new XMLHttpRequest();
    const errInfo = `download failed: ${url}, status: `;

    xhr.open('GET', url, true);

    if (options.xhrResponseType !== undefined) { xhr.responseType = options.xhrResponseType; }
    if (options.xhrWithCredentials !== undefined) { xhr.withCredentials = options.xhrWithCredentials; }
    if (options.xhrMimeType !== undefined && xhr.overrideMimeType) { xhr.overrideMimeType(options.xhrMimeType); }
    if (options.xhrTimeout !== undefined) { xhr.timeout = options.xhrTimeout; }

    if (options.xhrHeader) {
        for (const header in options.xhrHeader) {
            xhr.setRequestHeader(header, options.xhrHeader[header]);
        }
    }

    xhr.onload = () => {
        if (xhr.status === 200 || xhr.status === 0) {
            if (onComplete) { onComplete(null, xhr.response); }
        } else if (onComplete) { onComplete(new Error(`${errInfo}${xhr.status}(no response)`)); }
    };

    if (onProgress) {
        xhr.onprogress = (e) => {
            if (e.lengthComputable) {
                onProgress(e.loaded, e.total);
            }
        };
    }

    xhr.onerror = () => {
        if (onComplete) { onComplete(new Error(`${errInfo}${xhr.status}(error)`)); }
    };

    xhr.ontimeout = () => {
        if (onComplete) { onComplete(new Error(`${errInfo}${xhr.status}(time out)`)); }
    };

    xhr.onabort = () => {
        if (onComplete) { onComplete(new Error(`${errInfo}${xhr.status}(abort)`)); }
    };

    xhr.send(null);

    return xhr;
}

const downloadImage = (url, options, onComplete) => {
    const func = cc.sys.hasFeature(cc.sys.Feature.IMAGE_BITMAP) && cc.assetManager.allowImageBitmap ? cc.assetManager.downloader.downloadBlob : downloadImageByBuffer;
    func(url, options, onComplete);
}
const downloadImageByBuffer = (url, options, onComplete) => {
    console.debug("downloadImageByBuffer:" + url);
    downloadArrayBuffer(url, options, function (err, data) {
        if (err) {
            onComplete && onComplete(null, data);
            return;
        }
        if (checkIsEncripted(data, ENCRYPT_SIGN)) {
            let index = url.lastIndexOf(".");
            let suffix = url.substr(index + 1);
            let typeStr = imgTypes[suffix] || imgTypes["png"];
            data = decodeArrayBuffer(data, ENCRYPT_SIGN, ENCRYPT_KEY);
            let base64code = arrayBufferToBase64Img(data);
            base64code = `data:${typeStr};base64,${base64code}`
            cc.assetManager.downloader.downloadDomImage(base64code, options, onComplete);
        }
        else {
            cc.assetManager.downloader.downloadDomImage(url, options, onComplete);
        }
    })
}
const checkIsEncripted = (arrbuf, sign) => {
    if (!sign) {
        return false;
    }

    let signBuf = new Uint8Array(strToBytes(sign));
    let buffer = new Uint8Array(arrbuf);
    for (let i = 0; i < signBuf.length; i++) {
        if (buffer[i] != signBuf[i]) {
            return false;
        }
    }
    return true
}

const arrayBufferToBase64Img = (buffer) => {
    let binary = "";
    const myTypedArray = new Uint8Array(buffer)
    for (let len = buffer.byteLength, i = 0; i < len; i++) {
        binary += String.fromCharCode(myTypedArray[i]);
    }
    return btoa(binary);
}
const strToBytes = (str) => {
    let size = str.length;
    let result = [];
    for (let i = 0; i < size; i++) {
        result.push(str.charCodeAt(i));
    }
    return result;
}
const decodeArrayBuffer = (arrbuf, sign, key) => {
    let signBuf = new Uint8Array(strToBytes(sign));
    let keyBytes = strToBytes(key);
    let buffer = new Uint8Array(arrbuf);

    let size = buffer.length - signBuf.length;
    let _outArrBuf = new ArrayBuffer(size)
    let outBuffer = new Uint8Array(_outArrBuf)

    let idx = 0;
    for (let i = 0; i < size; i++) {
        let b = buffer[signBuf.length + i];
        let db = b ^ keyBytes[idx]
        if (++idx >= keyBytes.length) {
            idx = 0
        }
        outBuffer[i] = db;
    }
    return outBuffer;
}

_downloaders = {
    // Images
    '.png': downloadImage,
    // '.jpg': downloadImage,
    // '.bmp': downloadImage,
    // '.jpeg': downloadImage,
    // '.gif': downloadImage,
    // '.ico': downloadImage,
    // '.tiff': downloadImage,
    // '.webp': downloadImage,
    // '.image': downloadImage,
    // '.pvr': downloadArrayBuffer,
    // '.pkm': downloadArrayBuffer,
    // '.astc': downloadArrayBuffer,

    // // Txt
    // '.txt': downloadText,
    // '.xml': downloadText,
    // '.vsh': downloadText,
    // '.fsh': downloadText,
    // '.atlas': downloadText,

    // '.tmx': downloadText,
    // '.tsx': downloadText,

    // '.json': downloadJson,
    // '.ExportJson': downloadJson,
    // '.plist': downloadText,

    // '.ccon': downloadCCON,
    // '.cconb': downloadCCONB,

    // '.fnt': downloadText,

    // // Binary
    // '.binary': downloadArrayBuffer,
    // '.bin': downloadArrayBuffer,
    // '.dbbin': downloadArrayBuffer,
    // '.skel': downloadArrayBuffer,

    // '.js': downloadScript,

    // bundle: downloadBundle,

    // default: downloadText,
};
if (!cc.sys.isNative) {
    cc.assetManager.downloader.register(_downloaders);
}