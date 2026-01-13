import React from 'react';
import Cropper, {ReactCropperElement} from "react-cropper";
import "cropperjs/dist/cropper.css";
import {Button} from "primereact/button";
import {Dialog} from "primereact/dialog";

const ImageCropper = ({showCropperModal, cropperRef, croppedImageURL, closeCropperModal, getCropData, aspectRatio}: {showCropperModal: boolean, cropperRef:ReactCropperElement | any, croppedImageURL: string | null | any, closeCropperModal: () => void, getCropData: () => any, aspectRatio: number}) => {
    return (
        <div>
            <Dialog visible={showCropperModal} onHide={closeCropperModal} breakpoints={{"960px": "75vw", "640px": "90vw"}}>
                <Cropper
                    ref={cropperRef}
                    initialAspectRatio={1}
                    aspectRatio={aspectRatio}
                    src={croppedImageURL || ''}
                    viewMode={1}
                    background={false}
                    responsive={true}
                    autoCropArea={0.8}
                    checkOrientation={true}
                    cropBoxResizable={true}
                    guides={true}
                    minContainerWidth={400}
                    minContainerHeight={400}
                    style={{ height: 400, width: 600}}
                />
                <Button label="Crop Image" onClick={getCropData} className="mt-3"/>
            </Dialog>
        </div>
    );
};

export default ImageCropper;