import type { IMetadataSubscription } from 'meta-bind-core/src/metadata/IMetadataSubscription';
import type { Metadata } from 'meta-bind-core/src/metadata/MetadataSource';

export interface IMetadataCacheItem {
	subscriptions: IMetadataSubscription[];

	/**
	 * The cycles since the last change to the cache by the plugin.
	 */
	externalWriteLock: number;
	/**
	 * Whether the cache was changed by the plugin. If this is true, the frontmatter should be updated.
	 */
	dirty: boolean;
	/**
	 * Counts the writes to the cache by the plugin. The cycle compares it before and after a write-back,
	 * to see whether a write landed while the write-back was in flight.
	 */
	writeCount: number;
	/**
	 * Whether a failed write-back has already been reported. Reset when a write-back succeeds,
	 * so a write-back that keeps failing is reported once and not on every cycle.
	 */
	syncFailureReported: boolean;
	/**
	 * The cycles that the cache has been inactive, meaning no listener registered to it.
	 */
	cyclesWithoutListeners: number;
}

export interface FilePathMetadataCacheItem extends IMetadataCacheItem {
	storagePath: string;
	data: Metadata;
}

export interface GlobalMetadataCacheItem extends IMetadataCacheItem {
	data: Metadata;
}
