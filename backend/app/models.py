from bson import ObjectId


def serialize_document(document):
    if document is None:
        return None

    result = dict(document)
    result["id"] = str(result.pop("_id"))

    return result