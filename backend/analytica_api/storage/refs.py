from analytica_api.domain.control_plane import ArtifactRecord
from analytica_api.storage.contracts import StorageObjectRef


def object_ref(artifact: ArtifactRecord) -> StorageObjectRef:
    """Convert persisted artifact metadata into a storage-provider reference."""

    return StorageObjectRef(
        key=artifact.storage_key,
        byte_size=artifact.byte_size,
        content_type=artifact.content_type,
        checksum_sha256=artifact.checksum_sha256,
    )
