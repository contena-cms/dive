import { AssetLoader } from '@contena-cms/dive/assetloader';
import {
    AssetExporter,
    type FileTypeToExporterOptions,
} from '@contena-cms/dive/assetexporter';
import { type FileType } from '@contena-cms/dive';

export class AssetConverter {
    private _uri: string = '';

    constructor(
        private _loader: AssetLoader,
        private _exporter: AssetExporter,
    ) {}

    public convert(uri: string): {
        to: <T extends FileType>(
            type: T,
            options?: FileTypeToExporterOptions[T],
        ) => Promise<ArrayBuffer>;
    } {
        this._uri = uri;
        return {
            to: this._to.bind(this),
        };
    }

    private async _to<T extends FileType>(
        type: T,
        options?: FileTypeToExporterOptions[T],
    ): Promise<ArrayBuffer> {
        const object3D = await this._loader.load(this._uri);
        return this._exporter.export(object3D, type, options);
    }
}
