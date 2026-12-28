
def logical_and(p: bool, q: bool) -> bool:
    """Menghasilkan True jika kedua kondisi benar."""
    return p and q


def logical_or(p: bool, q: bool) -> bool:
    """Menghasilkan True jika minimal satu kondisi benar."""
    return p or q


def logical_not(p: bool) -> bool:
    """Membalik nilai kebenaran."""
    return not p


def logical_xor(p: bool, q: bool) -> bool:
    """Menghasilkan True jika tepat satu kondisi benar."""
    return p != q


def can_submit_rating(
    is_logged_in: bool,
    rating: int,
) -> bool:
    """Memeriksa apakah pengguna boleh mengirim rating."""
    rating_valid = 1 <= rating <= 5
    return is_logged_in and rating_valid
