<template>
    <div class="container max-w-[100%]">
        <div class="wrapper">
            <RouterLink class="section" :to="{ name: 'characters' }">
                    <div class="item characters">
                    </div>
                    <h3>Characters</h3>
            </RouterLink>
            <a class="section" href="">
                    <div class="item episodes">
                    </div>
                    <h3>Episodes</h3>
            </a>
            <RouterLink class="section" :to="{ name: 'locations'}">
                    <div class="item locations">
                    </div>
                    <h3>Locations</h3>
            </RouterLink>
        </div>
    </div>
</template>

<script>
export default {

}
</script>

<style scoped>
.container{
    height: 100vh;
}
.container .wrapper{
    height: 100%;
    width: 100%;
    position: relative;
}
.container .wrapper .section{
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    cursor: pointer;
    position: relative;

}
.container .wrapper .section h3{
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%,-50%);
    z-index: 99;
    color: #fff;
    font-size: 24px;
}
.container .wrapper .section > .item{
    background-size: cover;
    background-position: center;
    position: absolute;
    background-repeat: no-repeat;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: -1;
    -webkit-filter: brightness(39%) contrast(114%) grayscale(79%) saturate(148%);
    filter: brightness(39%) contrast(114%) grayscale(79%) saturate(148%);
    transform: scale(1);
    transition: 0.3s ease;
}
.container .wrapper .section:nth-child(3) > .item{
    -webkit-filter: brightness(39%) contrast(114%) grayscale(79%) saturate(148%);
    filter: brightness(85%) contrast(114%) grayscale(79%) saturate(148%);
}
.container .wrapper .section:hover > div{
    -webkit-filter: unset !important;
    transform: scale(1.1) !important;
    filter: unset !important;
}
.container .wrapper .section:nth-child(1){
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: 50%;
    -webkit-clip-path: polygon(0 0, 100% 0, 100% 50%, 0% 100%);
}
.container .wrapper .section:nth-child(2){
    position: absolute;
    left: 0;
    bottom: 0;
    height: 50%;
    width: 100%;
    -webkit-clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
.container .wrapper .section:nth-child(3){
    position: absolute;
    right: 0;
    top: 0;
    height: 100%;
    width: 50%;
    -webkit-clip-path: polygon(100% 0, 0% 0, 0% 50%, 100% 100%);
}
.container .wrapper .section .characters{
    background-image: url('../assets/character3.jpg');
}
.container .wrapper .section .episodes{
    background-image: url('../assets/episodes.jpg');
}
.container .wrapper .section .locations{
    background-image: url('../assets/locations.jpg');
}

</style>